import { isRegistrationOpen, type Event } from "@/core/domain/entities/event";
import type { EventRepository } from "../ports/event-repository";
import type { Clock } from "../ports/runtime";

export interface AgendaMonth {
  year: number;
  /** 1 = janeiro … 12 = dezembro. */
  month: number;
}

export interface Agenda extends AgendaMonth {
  /** Eventos do mês, em ordem de data. */
  events: Event[];
  /** Evento em destaque: o próximo com inscrições abertas (ou o último do mês, se todos passaram). */
  featured: Event;
}

/** Início do mês no fuso do evento (Brasília, sem horário de verão). */
const monthStart = (year: number, month: number) =>
  new Date(`${year}-${String(month).padStart(2, "0")}-01T00:00:00-03:00`);

export class GetAgendaUseCase {
  constructor(
    private readonly events: EventRepository,
    private readonly clock: Clock,
  ) {}

  async execute({ year, month }: AgendaMonth): Promise<Agenda> {
    const from = monthStart(year, month);
    const to = month === 12 ? monthStart(year + 1, 1) : monthStart(year, month + 1);

    const events = (await this.events.list())
      .filter((e) => e.startsAt >= from && e.startsAt < to)
      .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
    if (events.length === 0) throw new Error(`Nenhum evento na agenda de ${month}/${year}.`);

    const now = this.clock.now();
    const featured = events.find((e) => isRegistrationOpen(e, now)) ?? events[events.length - 1];
    return { year, month, events, featured };
  }
}
