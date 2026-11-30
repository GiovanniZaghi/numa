import { isRegistrationOpen, resolveSession } from "@/core/domain/entities/event";
import { createRegistration } from "@/core/domain/entities/registration";
import { DomainError, EventNotFoundError, RegistrationClosedError, SoldOutError } from "@/core/domain/errors";
import type { RegisterAttendeeDTO, RegisterAttendeeOutput } from "../dtos/register-attendee.dto";
import type { ConfirmationChannel } from "../ports/confirmation-channel";
import type { EventRepository } from "../ports/event-repository";
import type { RegistrationRepository } from "../ports/registration-repository";
import type { Clock, IdGenerator } from "../ports/runtime";

export class RegisterAttendeeUseCase {
  constructor(
    private readonly events: EventRepository,
    private readonly registrations: RegistrationRepository,
    private readonly confirmation: ConfirmationChannel,
    private readonly ids: IdGenerator,
    private readonly clock: Clock,
  ) {}

  async execute(input: RegisterAttendeeDTO): Promise<RegisterAttendeeOutput> {
    const event = await this.events.findBySlug(input.eventSlug);
    if (!event) throw new EventNotFoundError(input.eventSlug);

    const now = this.clock.now();
    if (!isRegistrationOpen(event, now)) throw new RegistrationClosedError();

    const session = resolveSession(event, input.sessionId);
    if (event.asksTrainingExperience && !input.trainedBefore) {
      throw new DomainError("Conta pra gente se você já treinou antes.", "trainedBefore");
    }
    const draft = createRegistration(
      {
        ...input,
        sessionId: session?.id ?? null,
        trainedBefore: event.asksTrainingExperience ? input.trainedBefore : null,
      },
      { id: this.ids.next(), now },
    );
    const capacity = session ? session.capacity : event.capacity;
    const reservation = await this.registrations.saveWithinCapacity(draft, capacity, {
      waitlist: !event.closesWhenFull,
    });
    if (!reservation) throw new SoldOutError();
    const { registration, waitlistPosition } = reservation;

    return {
      registrationId: registration.id,
      confirmationUrl: this.confirmation.createConfirmationLink(registration, event),
      waitlisted: registration.waitlisted,
      waitlistPosition,
    };
  }
}
