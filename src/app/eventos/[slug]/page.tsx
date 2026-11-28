import { EventLanding } from "@/components/landing/event-landing";
import { eventMetadata, getAgenda, loadEventPage } from "@/components/landing/load-event-page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60;
// Só os eventos da agenda têm página.
export const dynamicParams = false;

export async function generateStaticParams() {
  const agenda = await getAgenda();
  return agenda.events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eventos/[slug]">): Promise<Metadata> {
  return eventMetadata((await params).slug);
}

/** Um evento da agenda: mesmo calendário no topo, com as informações e o formulário deste evento. */
export default async function EventPage({ params }: PageProps<"/eventos/[slug]">) {
  const page = await loadEventPage((await params).slug);
  if (!page) notFound();
  return <EventLanding {...page} />;
}
