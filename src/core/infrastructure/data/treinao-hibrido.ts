import type { Event } from "@/core/domain/entities/event";
import { money } from "@/core/domain/value-objects/money";
import { numaExperiencia } from "./numa-experiencia";

const session = (id: string, label: string, start: string, end: string) => ({
  id,
  label,
  startsAt: new Date(`2026-12-05T${start}:00-03:00`),
  endsAt: new Date(`2026-12-05T${end}:00-03:00`),
  capacity: 6,
});

/** Agenda de dezembro: sábado, 05/12, a partir das 8h. Gratuito, em 3 turmas de 6 pessoas, com ação voluntária opcional. */
export const treinaoHibrido: Omit<Event, "payment" | "contact"> = {
  slug: "treinao-hibrido",
  name: "Treinão Híbrido + Ação Voluntária",
  emoji: "📣",
  organizer: "Numa Club",
  tagline:
    "Uma manhã de treino híbrido em turmas pequenas, para conhecer o Studio, reunir a galera e ainda espalhar o espírito de Natal.",
  startsAt: new Date("2026-12-05T08:00:00-03:00"),
  endsAt: new Date("2026-12-05T10:40:00-03:00"),
  location: {
    venueName: "Estúdio AE Carvalho",
    street: "Rua Visconde de Aguiar Toledo",
    neighborhood: "Jardim Medina",
    city: "Poá",
    state: "SP",
    region: "Alto Tietê",
    // Pin do "Centro de Treinamento Físico Carvalho" no Google Maps.
    coordinates: { lat: -23.5148215, lng: -46.3468894 },
  },
  price: money(0),
  capacity: 18,
  sessions: [
    session("turma-1", "1ª turma · 8h às 8h40", "08:00", "08:40"),
    session("turma-2", "2ª turma · 9h às 9h40", "09:00", "09:40"),
    session("turma-3", "3ª turma · 10h às 10h40", "10:00", "10:40"),
  ],
  ctaLabel: "Escolher minha turma",
  asksTrainingExperience: true,
  cancellationWindowHours: 24,
  manifesto: numaExperiencia.manifesto,
  manifestoNote: {
    label: "Ação voluntária (opcional)",
    text: "Nesse dia também vamos arrecadar panetones ou chocotones para a campanha Natal Esperança e Destino. As doações vão para as crianças do Jardim Maitê, em Suzano. Participar é opcional, mas toda ajuda faz diferença! ❤️",
  },
  highlightsTitle: { lead: "Treino, comunidade e", emphasis: "um Natal solidário" },
  pillars: [
    {
      title: "Treino híbrido",
      description: "Aulas de 40 minutos em turmas de 6 pessoas, com atenção de perto para cada uma.",
    },
    {
      title: "Conheça o Studio",
      description: "Uma oportunidade de conhecer o Estúdio AE Carvalho e quem faz o treino acontecer.",
    },
    {
      title: "Natal solidário",
      description: "Leve um panetone ou chocotone e ajude a fazer o Natal das crianças do Jardim Maitê.",
    },
  ],
  highlights: [
    {
      emoji: "🏋️‍♀️",
      title: "3 turmas, 6 vagas cada",
      description: "Escolha o seu horário: 8h, 9h ou 10h. Cada aula dura 40 minutos.",
    },
    {
      emoji: "🎄",
      title: "Ação voluntária",
      description: "Opcional: traga um panetone ou chocotone para a campanha Natal Esperança e Destino.",
    },
    {
      emoji: "💗",
      title: "Gratuito",
      description: "É só se inscrever e escolher a turma. As vagas são limitadas!",
    },
  ],
  // Cada turma aparece na programação.
  schedule: [
    { time: "08:00", title: "1ª turma", description: "Das 8h às 8h40." },
    { time: "09:00", title: "2ª turma", description: "Das 9h às 9h40." },
    { time: "10:00", title: "3ª turma", description: "Das 10h às 10h40." },
  ],
  inclusions: [
    "Aula de treino híbrido de 40 minutos",
    "Turmas pequenas, com 6 pessoas",
    "Ação voluntária de Natal (opcional)",
  ],
  partners: [],
  dressCode: [],
  faq: [
    {
      question: "Precisa pagar?",
      answer: "Não! O Treinão Híbrido é gratuito. Só é preciso se inscrever e escolher a turma, porque as vagas são limitadas.",
    },
    {
      question: "Como funcionam as turmas?",
      answer:
        "São 3 turmas de 6 pessoas: 8h às 8h40, 9h às 9h40 e 10h às 10h40. Entre uma aula e outra há 20 minutos de intervalo para organização. Se a sua turma lotar, você entra na fila de espera dela.",
    },
    {
      question: "O que eu devo levar?",
      answer:
        "Roupa de treino, tênis, garrafinha de água e, se quiser participar da ação voluntária, um panetone ou chocotone.",
    },
    {
      question: "Onde será?",
      answer:
        "No Estúdio AE Carvalho: Rua Visconde de Aguiar Toledo, Jardim Medina, Poá (SP). Veja o mapa e as rotas na seção \"Local\" desta página.",
    },
  ],
};
