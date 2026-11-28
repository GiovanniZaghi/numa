import { EventLanding } from "@/components/landing/event-landing";
import { eventMetadata, loadEventPage } from "@/components/landing/load-event-page";
import type { Metadata } from "next";

// Página estática, regenerada a cada nova inscrição (revalidatePath) e, por segurança, a cada minuto.
export const revalidate = 60;

export function generateMetadata(): Promise<Metadata> {
  return eventMetadata();
}

/** Início: calendário da agenda com o próximo evento em destaque. */
export default async function HomePage() {
  const page = await loadEventPage();
  return <EventLanding {...page!} />;
}
