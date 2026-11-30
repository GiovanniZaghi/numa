import type { Event } from "@/core/domain/entities/event";
import { money } from "@/core/domain/value-objects/money";
import { numaHyrox } from "./numa-hyrox";

/** Agenda de dezembro: sábado, 19/12, às 7h30. Mesmo formato da Edição Hyrox (treino misto, Arena Polux). */
export const hyroxDeNatal: Omit<Event, "payment" | "contact"> = {
  ...numaHyrox,
  slug: "hyrox-de-natal",
  name: "Hyrox de Natal!",
  edition: undefined,
  emoji: "🎅",
  tagline: "Fechando o ano com o treino mais intenso da agenda: Hyrox misto, comunidade e clima de Natal.",
  startsAt: new Date("2026-12-19T07:30:00-03:00"),
  endsAt: null,
  price: money(2990),
  capacity: 40,
  // Bateu 40 inscritas, a inscrição fecha (sem fila de espera).
  closesWhenFull: true,
  asksTrainingExperience: true,
  manifestoNote: {
    label: "Treino misto",
    text: "O Hyrox de Natal é aberto para homens e mulheres. Traga quem treina com você!",
  },
  highlightsTitle: { lead: "Treino intenso, comunidade e", emphasis: "clima de Natal" },
  pillars: [
    {
      title: "Hyrox",
      description: "Aulão intenso e adaptado para todos os níveis, do iniciante ao avançado.",
    },
    {
      title: "Treino misto",
      description: "Aberto para homens e mulheres: chame quem treina com você.",
    },
    {
      title: "Clima de Natal",
      description: "O último treino da agenda do ano, para fechar dezembro com a comunidade Numa.",
    },
  ],
  highlights: [
    {
      emoji: "🏋️‍♀️",
      title: "Aulão de Hyrox misto",
      description: "Para homens e mulheres. Treino intenso e adaptado para todos os níveis, do iniciante ao avançado.",
    },
    {
      emoji: "🎄",
      title: "Edição de Natal",
      description: "O encerramento da agenda de dezembro, com a energia de fim de ano.",
    },
    {
      emoji: "💗",
      title: "Comunidade Numa",
      description: "Treinar junto, se desafiar e comemorar cada conquista com a galera.",
    },
  ],
  inclusions: ["Aulão de Hyrox misto, para todos os níveis", "Treino na Arena Polux, em Suzano"],
  faq: numaHyrox.faq.map((item) =>
    item.question === "Onde será o evento?"
      ? {
          ...item,
          answer:
            "Na Arena Polux: Rua Benjamin Constant, 1733 – Jardim Carlos Cooper, Suzano (SP), às 7h30 da manhã. Veja o mapa e as rotas na seção \"Local\" desta página.",
        }
      : item,
  ),
};
