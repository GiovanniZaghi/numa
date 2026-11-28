import "server-only";
import type { EventAvailability } from "@/core/application/use-cases/get-event-availability";
import { AGENDA_MONTH, container } from "@/core/container";
import type { Metadata } from "next";
import { cache } from "react";

export const getAgenda = cache(() => container.getAgenda.execute(AGENDA_MONTH));

/** Sem banco disponível (ex.: build sem DATABASE_URL), a página assume vagas abertas; o servidor decide na inscrição. */
export async function getAvailability(slug: string): Promise<EventAvailability> {
  try {
    return await container.getEventAvailability.execute(slug);
  } catch (error) {
    console.warn("[landing] disponibilidade indisponível:", error instanceof Error ? error.message : error);
    return { capacity: null, taken: 0, isFull: false, sessions: [] };
  }
}

/** Dados de um evento da agenda (ou do evento em destaque, sem slug). null se o slug não for da agenda. */
export async function loadEventPage(slug?: string) {
  const agenda = await getAgenda();
  const event = slug ? agenda.events.find((e) => e.slug === slug) : agenda.featured;
  if (!event) return null;
  return { agenda, event, availability: await getAvailability(event.slug) };
}

export async function eventMetadata(slug?: string): Promise<Metadata> {
  const agenda = await getAgenda();
  const event = slug ? agenda.events.find((e) => e.slug === slug) : agenda.featured;
  if (!event) return {};
  return {
    title: event.name,
    description: event.tagline,
    openGraph: { title: `${event.name} | ${event.organizer}`, description: event.tagline, locale: "pt_BR", type: "website" },
  };
}
