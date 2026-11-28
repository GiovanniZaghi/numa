import type { Event } from "@/core/domain/entities/event";
import { money } from "@/core/domain/value-objects/money";
import { numaExperiencia } from "./numa-experiencia";

/** Parceiras que já estavam nas edições anteriores, com logo. */
const returningPartners = ["lirio.u", "useinfinisea", "lorecriative", "anformulacoes"].map(
  (instagram) => numaExperiencia.partners.find((p) => p.instagram === instagram)!,
);

/**
 * Agenda de dezembro: domingo, 13/12. Gratuito, fecha o desafio dos 21 dias.
 * Horário e parque ainda não definidos: ajustar `startsAt`, `timeToBeConfirmed` e `location` quando confirmar.
 */
export const numaConfraNoParque: Omit<Event, "payment" | "contact"> = {
  slug: "numa-confra-no-parque",
  name: "NUMA Confra no Parque",
  emoji: "🏆",
  organizer: "Numa Club",
  tagline: "O encerramento do desafio dos 21 dias: premiação das ganhadoras, parceiros e muito mais, ao ar livre.",
  startsAt: new Date("2026-12-13T00:00:00-03:00"),
  endsAt: null,
  timeToBeConfirmed: true,
  location: {
    venueName: "Parque (local a confirmar)",
  },
  price: money(0),
  capacity: null,
  ctaLabel: "Quero participar",
  cancellationWindowHours: 24,
  manifesto: numaExperiencia.manifesto,
  manifestoNote: {
    label: "Desafio dos 21 dias",
    text: "A Confra marca o fim do desafio: é o dia de celebrar quem chegou até aqui e premiar as ganhadoras. 🥇",
  },
  highlightsTitle: { lead: "Conquista, conexão e", emphasis: "muita celebração" },
  pillars: [
    {
      title: "Premiação",
      description: "O dia de reconhecer as ganhadoras do desafio dos 21 dias.",
    },
    {
      title: "Confraternização",
      description: "Um encontro leve no parque para celebrar o ano com a comunidade Numa.",
    },
    {
      title: "Parceiros",
      description: "Marcas parceiras com novidades e mimos para quem estiver presente.",
    },
  ],
  highlights: [
    {
      emoji: "🥇",
      title: "Premiação do desafio",
      description: "Fim do desafio dos 21 dias, com premiação das ganhadoras.",
    },
    {
      emoji: "🌳",
      title: "Confra ao ar livre",
      description: "Um domingo no parque para celebrar com a comunidade Numa.",
    },
    {
      emoji: "🛍️",
      title: "Parceiros",
      description: "Velas, panelas, beleza, óleos essenciais e as marcas que já caminham com a gente.",
    },
  ],
  schedule: [],
  inclusions: ["Premiação das ganhadoras do desafio", "Encontro com os parceiros Numa", "Entrada gratuita"],
  partners: [
    { name: "Mari Velas", category: "Velas" },
    { name: "Sabrina Panelas", category: "Panelas" },
    { name: "Juliana Beauty", category: "Beleza" },
    { name: "Taine", category: "Óleos essenciais" },
    ...returningPartners,
  ],
  dressCode: [],
  faq: [
    {
      question: "Precisa pagar?",
      answer: "Não! A Confra é gratuita. A inscrição serve para a gente se organizar.",
    },
    {
      question: "Onde e em que horário?",
      answer: "O parque e o horário serão confirmados em breve, aqui no site e no Instagram @numa.club__.",
    },
    {
      question: "Quem pode participar?",
      answer: "A comunidade Numa toda! A premiação é das participantes do desafio dos 21 dias.",
    },
  ],
};
