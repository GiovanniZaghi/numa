import "server-only";
import { DeleteRegistrationUseCase } from "./application/use-cases/delete-registration";
import { ExportPaidRegistrationsUseCase } from "./application/use-cases/export-paid-registrations";
import { GetAgendaUseCase } from "./application/use-cases/get-agenda";
import { GetEventUseCase } from "./application/use-cases/get-event";
import { GetEventAvailabilityUseCase } from "./application/use-cases/get-event-availability";
import { ListEventsUseCase } from "./application/use-cases/list-events";
import { ListRegistrationsUseCase } from "./application/use-cases/list-registrations";
import { RegisterAttendeeUseCase } from "./application/use-cases/register-attendee";
import { SetRegistrationPaidUseCase } from "./application/use-cases/set-registration-paid";
import { WhatsAppConfirmationChannel } from "./infrastructure/channels/whatsapp-confirmation-channel";
import { env } from "./infrastructure/config/env";
import { getDb } from "./infrastructure/database/client";
import { JsPdfPaidRegistrationsReport } from "./infrastructure/reports/jspdf-paid-registrations-report";
import { PostgresRegistrationRepository } from "./infrastructure/repositories/postgres-registration-repository";
import { StaticEventRepository } from "./infrastructure/repositories/static-event-repository";

// Composition root: único lugar que conhece as implementações concretas.
const clock = { now: () => new Date() };
const ids = { next: () => crypto.randomUUID() };

const eventRepository = new StaticEventRepository({
  pixKey: env.PIX_KEY ?? null,
  whatsappNumber: env.WHATSAPP_NUMBER ?? null,
});
const registrationRepository = new PostgresRegistrationRepository(getDb);
const confirmationChannel = new WhatsAppConfirmationChannel(env.WHATSAPP_NUMBER ?? null);

export const container = {
  getEvent: new GetEventUseCase(eventRepository),
  getAgenda: new GetAgendaUseCase(eventRepository, clock),
  listEvents: new ListEventsUseCase(eventRepository),
  registerAttendee: new RegisterAttendeeUseCase(
    eventRepository,
    registrationRepository,
    confirmationChannel,
    ids,
    clock,
  ),
  getEventAvailability: new GetEventAvailabilityUseCase(eventRepository, registrationRepository),
  listRegistrations: new ListRegistrationsUseCase(eventRepository, registrationRepository),
  setRegistrationPaid: new SetRegistrationPaidUseCase(registrationRepository, clock),
  deleteRegistration: new DeleteRegistrationUseCase(registrationRepository),
  exportPaidRegistrations: new ExportPaidRegistrationsUseCase(
    eventRepository,
    registrationRepository,
    new JsPdfPaidRegistrationsReport(),
    clock,
  ),
};

/** Mês exibido no calendário da landing page. O evento em destaque (landing e painel) sai dele. */
export const AGENDA_MONTH = { year: 2026, month: 12 } as const;
