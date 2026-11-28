import type { RegistrationRepository } from "../ports/registration-repository";
import type { EventRepository } from "../ports/event-repository";
import { GetEventUseCase } from "./get-event";

export interface SessionAvailability {
  sessionId: string;
  isFull: boolean;
}

export interface EventAvailability {
  /** null = sem limite de vagas. */
  capacity: number | null;
  /** Inscrições que ocupam vaga. */
  taken: number;
  /** Com turmas, o evento só esgota quando todas esgotam. */
  isFull: boolean;
  sessions: SessionAvailability[];
}

export class GetEventAvailabilityUseCase {
  private readonly getEvent: GetEventUseCase;

  constructor(
    events: EventRepository,
    private readonly registrations: RegistrationRepository,
  ) {
    this.getEvent = new GetEventUseCase(events);
  }

  async execute(eventSlug: string): Promise<EventAvailability> {
    const event = await this.getEvent.execute(eventSlug);
    const { confirmed, confirmedBySession } = await this.registrations.count(eventSlug);

    const sessions = (event.sessions ?? []).map((session) => ({
      sessionId: session.id,
      isFull: (confirmedBySession[session.id] ?? 0) >= session.capacity,
    }));
    const isFull =
      sessions.length > 0 ? sessions.every((s) => s.isFull) : event.capacity !== null && confirmed >= event.capacity;

    return { capacity: event.capacity, taken: confirmed, isFull, sessions };
  }
}
