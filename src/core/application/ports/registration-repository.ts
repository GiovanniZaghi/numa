import type { Registration } from "@/core/domain/entities/registration";

/** confirmed/paid/pending consideram só quem tem vaga; waitlist é a fila de espera. */
export type PaymentStatusFilter = "all" | "confirmed" | "paid" | "pending" | "waitlist";

export interface RegistrationQuery {
  eventSlug: string;
  status?: PaymentStatusFilter;
  /** Busca por nome, WhatsApp ou protocolo. */
  search?: string;
}

export interface RegistrationCounts {
  /** Todas as inscrições, incluindo a fila. */
  total: number;
  /** Inscrições que ocupam vaga (pagas + pendentes). */
  confirmed: number;
  paid: number;
  pending: number;
  waitlisted: number;
  /** Vagas ocupadas por turma (id da turma → total). */
  confirmedBySession: Record<string, number>;
}

export interface CapacityReservation {
  registration: Registration;
  /** Posição na fila (1 = próxima), ou null se conseguiu vaga. */
  waitlistPosition: number | null;
}

export interface RegistrationRepository {
  /**
   * Grava a inscrição decidindo, de forma atômica, se ela ocupa vaga ou vai para a fila
   * (evita passar da capacidade com inscrições simultâneas). Com turma, a capacidade é a da turma.
   * Com `waitlist: false`, nada é gravado quando está lotado e o retorno é null.
   */
  saveWithinCapacity(
    registration: Registration,
    capacity: number | null,
    options?: { waitlist?: boolean },
  ): Promise<CapacityReservation | null>;
  update(registration: Registration): Promise<void>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Registration | null>;
  /** Ordenado da mais recente para a mais antiga. */
  list(query: RegistrationQuery): Promise<Registration[]>;
  count(eventSlug: string): Promise<RegistrationCounts>;
}
