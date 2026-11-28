import grupoBandeira from "@/assets/photos/hero-grupo-bandeira.jpg";
import pilatesParque from "@/assets/photos/hero-pilates-parque.jpg";
import turmaCorreria from "@/assets/photos/hero-turma-correria.jpg";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, SparkleIcon } from "@/components/ui/icons";
import type { Agenda } from "@/core/application/use-cases/get-agenda";
import { isRegistrationOpen, shortLocation, type Event } from "@/core/domain/entities/event";
import { dayOfMonth, formatEventTime, formatPrice, formatWeekdayShort } from "@/lib/format";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { eventHref } from "./navigation";
import { PhotoBackdrop } from "./photo-backdrop";

const photos = [turmaCorreria, pilatesParque, grupoBandeira];
const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];

interface AgendaHeroProps {
  agenda: Agenda;
  /** Evento cujas informações a página está mostrando. */
  selected: Event;
}

/** Topo da landing: calendário do mês com os eventos; cada um leva direto ao formulário dele. */
export function AgendaHero({ agenda, selected }: AgendaHeroProps) {
  const monthName = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(agenda.year, agenda.month - 1, 1)),
  );

  return (
    <section id="topo" className="relative isolate overflow-hidden bg-magenta pt-32 pb-36 text-white md:pt-40 md:pb-44">
      <PhotoBackdrop photos={photos} opacity={0.35} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-dots" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grain opacity-[0.15] mix-blend-overlay" />
      <div aria-hidden className="absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full bg-petal/40 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 -z-10 size-[30rem] rounded-full bg-magenta-ink/50 blur-3xl" />

      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-x-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] uppercase backdrop-blur-sm">
            <SparkleIcon className="size-3.5 text-petal" />
            {selected.organizer} · Agenda
          </p>
          <h1 className="mt-8 text-5xl leading-[0.95] font-semibold tracking-tight md:text-7xl">
            Agenda de <span className="block capitalize">{monthName}</span>
          </h1>
          <p className="mt-3 font-script text-5xl text-petal md:text-6xl">Vamos juntas?</p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed font-light text-white/85">
            {agenda.events.length} encontros para fechar o ano em movimento. Escolha um evento para ver os detalhes e garantir
            a sua vaga.
          </p>
        </div>

        <MonthCalendar agenda={agenda} selected={selected} monthName={monthName} />

        <ol className="grid grid-cols-1 gap-3 lg:col-start-1 lg:row-start-2">
          {agenda.events.map((event) => (
            <li key={event.slug}>
              <EventCard event={event} active={event.slug === selected.slug} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function EventCard({ event, active }: { event: Event; active: boolean }) {
  const open = isRegistrationOpen(event);
  return (
    <Link
      href={eventHref(event, open)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center gap-4 rounded-3xl p-3 pr-5 ring-1 transition sm:gap-5",
        active
          ? "bg-cream text-ink shadow-2xl shadow-magenta-ink/30 ring-transparent"
          : "bg-white/10 ring-white/20 backdrop-blur-sm hover:bg-white/20",
        !open && "opacity-60",
      )}
    >
      <span
        className={cn(
          "grid size-16 shrink-0 place-items-center rounded-2xl text-center leading-none sm:size-18",
          active ? "bg-magenta text-white" : "bg-white text-magenta",
        )}
      >
        <span>
          <span className="block text-[10px] font-bold tracking-widest uppercase">{formatWeekdayShort(event.startsAt)}</span>
          <span className="mt-1 block text-2xl font-semibold sm:text-3xl">{String(dayOfMonth(event.startsAt)).padStart(2, "0")}</span>
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-tight font-bold">
          {event.name} {event.emoji}
        </span>
        <span className={cn("mt-1 block truncate text-sm", active ? "text-muted" : "text-white/70")}>
          {shortLocation(event.location)} · {formatEventTime(event)}
        </span>
        <span
          className={cn(
            "mt-2 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase",
            active ? "bg-blush text-magenta" : "bg-white/15 text-white",
          )}
        >
          {open ? formatPrice(event.price) : "Encerrado"}
        </span>
      </span>

      {open && (
        <ArrowRightIcon
          className={cn("size-5 shrink-0 transition group-hover:translate-x-1", active ? "text-magenta" : "text-white/70")}
        />
      )}
    </Link>
  );
}

function MonthCalendar({ agenda, selected, monthName }: AgendaHeroProps & { monthName: string }) {
  const firstWeekday = new Date(Date.UTC(agenda.year, agenda.month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(agenda.year, agenda.month, 0)).getUTCDate();
  const eventsByDay = new Map(agenda.events.map((event) => [dayOfMonth(event.startsAt), event]));
  const cells = [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="relative mx-auto w-full max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mr-0 lg:self-center">
      <article className="rotate-1 rounded-[2rem] bg-cream p-5 text-ink shadow-2xl shadow-magenta-ink/40 transition duration-500 hover:rotate-0 sm:p-7">
        <header className="flex items-baseline justify-between">
          <p className="text-xs font-bold tracking-[0.3em] text-magenta uppercase">Numa</p>
          <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
            {monthName} {agenda.year}
          </p>
        </header>

        <div aria-label={`Calendário de ${monthName}`} className="mt-5 grid grid-cols-7 gap-1 text-center sm:gap-1.5">
          {weekdays.map((day, i) => (
            <span key={i} className="pb-2 text-[11px] font-bold text-muted">
              {day}
            </span>
          ))}
          {cells.map((day, i) => {
            if (day === null) return <span key={`empty-${i}`} aria-hidden />;
            const event = eventsByDay.get(day);
            if (!event) {
              return (
                <span key={day} className="grid aspect-square place-items-center rounded-xl text-sm text-ink/45">
                  {day}
                </span>
              );
            }
            const open = isRegistrationOpen(event);
            const active = event.slug === selected.slug;
            return (
              <Link
                key={day}
               
                href={eventHref(event, open)}
                aria-label={`${day} de ${monthName}: ${event.name}${open ? ", inscrever-se" : " (encerrado)"}`}
                title={event.name}
                className={cn(
                  "relative grid aspect-square place-items-center rounded-xl text-base font-bold transition hover:scale-110",
                  open ? "bg-magenta text-white shadow-lg shadow-magenta/30" : "bg-ink/10 text-ink/50",
                  active && "ring-4 ring-petal ring-offset-2 ring-offset-cream",
                )}
              >
                {day}
                {event.emoji && (
                  <span aria-hidden className="absolute -top-2 -right-1.5 text-base leading-none">
                    {event.emoji}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <p className="mt-5 border-t border-dashed border-ink/15 pt-4 text-center text-sm text-muted">
          Toque no dia marcado para se inscrever 💗
        </p>
      </article>
    </div>
  );
}
