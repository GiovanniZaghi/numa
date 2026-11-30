import type { ConfirmationChannel } from "@/core/application/ports/confirmation-channel";
import { isFree, type Event } from "@/core/domain/entities/event";
import { registrationProtocol, trainingExperienceLabels, type Registration } from "@/core/domain/entities/registration";
import { formatPhone } from "@/core/domain/value-objects/phone";

export class WhatsAppConfirmationChannel implements ConfirmationChannel {
  constructor(private readonly businessNumber: string | null) {}

  createConfirmationLink(registration: Registration, event: Event): string {
    const session = event.sessions?.find((s) => s.id === registration.sessionId);
    const details = [
      `*Evento:* ${event.name}`,
      `*Nome:* ${registration.fullName}`,
      `*WhatsApp:* ${formatPhone(registration.whatsapp)}`,
      `*Contato de emergência:* ${registration.emergencyContact}`,
      ...(session ? [`*Turma:* ${session.label}`] : []),
      ...(registration.trainedBefore
        ? [`*Já treinou antes:* ${trainingExperienceLabels[registration.trainedBefore]}`]
        : []),
    ];
    const protocol = `Protocolo: ${registrationProtocol(registration)}`;

    const message = (
      registration.waitlisted
        ? [
            "Olá! Entrei na *fila de espera* 💗",
            "",
            ...details,
            "",
            protocol,
            "Se abrir uma vaga, me avisem por aqui!",
          ]
        : [
            "Olá! Quero confirmar minha inscrição 💗",
            "",
            ...details,
            "",
            "✅ Autorizo o uso de imagem",
            `✅ Ciente das condições de cancelamento (${event.cancellationWindowHours}h)`,
            "",
            protocol,
            ...(isFree(event) ? [] : ["Segue o comprovante do Pix:"]),
          ]
    ).join("\n");

    const base = this.businessNumber
      ? `https://wa.me/${this.businessNumber}`
      : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(message)}`;
  }
}
