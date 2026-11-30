import type { Event } from "@/core/domain/entities/event";
import { money } from "@/core/domain/value-objects/money";
import { numaExperiencia } from "./numa-experiencia";

/** Parceiras que já estavam nas edições anteriores, com logo. */
const returningPartners = ["lirio.u", "useinfinisea", "lorecriative", "anformulacoes"].map(
  (instagram) => numaExperiencia.partners.find((p) => p.instagram === instagram)!,
);

/** Agenda de dezembro: domingo, 13/12, às 7h30 no Parque Max Feffer. Gratuito, fecha o desafio dos 21 dias. */
export const numaConfraNoParque: Omit<Event, "payment" | "contact"> = {
  slug: "numa-confra-no-parque",
  name: "NUMA Confra no Parque",
  emoji: "🏆",
  organizer: "Numa Club",
  tagline: "O encerramento do desafio dos 21 dias: premiação das ganhadoras, parceiros e muito mais, ao ar livre.",
  startsAt: new Date("2026-12-13T07:30:00-03:00"),
  endsAt: null,
  location: {
    venueName: "Parque Max Feffer",
    street: "Av. Sen. Roberto Simonsen",
    neighborhood: "Jardim Imperador",
    city: "Suzano",
    state: "SP",
    region: "Alto Tietê",
  },
  price: money(0),
  capacity: null,
  ctaLabel: "Quero participar",
  asksTrainingExperience: true,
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
    { name: "Mari Velas", category: "Velas", instagram: "natvaessence", logoUrl: "/partners/natvaessence.jpg" },
    {
      name: "Sabrina Panelas",
      category: "Panelas",
      whatsappGroup: "https://chat.whatsapp.com/K2NdTv1EY4HL7Cx8i4uWZi",
      logoUrl: "/partners/sabrina-panelas.jpg",
    },
    { name: "Juliana Beauty", category: "Beleza", instagram: "julianafa.beauty", logoUrl: "/partners/julianafa.beauty.jpg" },
    { name: "Taine", category: "Óleos essenciais", instagram: "taine.spacheco", logoUrl: "/partners/taine.spacheco.jpg" },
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
      answer:
        "No Parque Max Feffer, em Suzano (SP), às 7h30 da manhã. Veja o mapa e as rotas na seção \"Local\" desta página.",
    },
    {
      question: "Quem pode participar?",
      answer: "A comunidade Numa toda! A premiação é das participantes do desafio dos 21 dias.",
    },
  ],
};
