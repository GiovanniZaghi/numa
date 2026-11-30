import type { Agenda } from "@/core/application/use-cases/get-agenda";
import type { EventAvailability } from "@/core/application/use-cases/get-event-availability";
import { isRegistrationOpen, type Event } from "@/core/domain/entities/event";
import { formatPrice } from "@/lib/format";
import { AgendaHero } from "./agenda-hero";
import { DressCodeSection } from "./dress-code-section";
import { FaqSection } from "./faq-section";
import { HighlightsSection } from "./highlights-section";
import { LocationSection } from "./location-section";
import { ManifestoSection } from "./manifesto-section";
import { MobileCta } from "./mobile-cta";
import { buildNavigation } from "./navigation";
import { PartnersSection } from "./partners-section";
import { RegistrationSection } from "./registration/registration-section";
import { ScheduleSection } from "./schedule-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

interface EventLandingProps {
  agenda: Agenda;
  event: Event;
  availability: EventAvailability;
}

/** Landing de um evento da agenda: o calendário no topo e, abaixo, as informações do evento escolhido. */
export function EventLanding({ agenda, event, availability }: EventLandingProps) {
  const navigation = buildNavigation(event);
  const { isFull } = availability;
  const open = isRegistrationOpen(event);
  // Evento sem fila de espera que lotou: inscrição trancada.
  const soldOut = isFull && !!event.closesWhenFull;

  return (
    <>
      <SiteHeader navigation={navigation} isFull={isFull && !soldOut} />
      <main>
        <AgendaHero agenda={agenda} selected={event} />
        <ManifestoSection event={event} />
        <HighlightsSection event={event} />
        <ScheduleSection event={event} />
        <PartnersSection event={event} />
        <DressCodeSection event={event} />
        <RegistrationSection event={event} availability={availability} open={open} soldOut={soldOut} />
        <LocationSection event={event} />
        <FaqSection event={event} />
      </main>
      <SiteFooter navigation={navigation} />
      {open && !soldOut && <MobileCta price={formatPrice(event.price)} isFull={isFull} />}
      <EventJsonLd event={event} isFull={isFull} />
    </>
  );
}

function EventJsonLd({ event, isFull }: { event: Event; isFull: boolean }) {
  // Sem horário definido, informa só a data.
  const date = (d: Date) =>
    event.timeToBeConfirmed ? d.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }) : d.toISOString();
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.tagline,
    startDate: date(event.startsAt),
    ...(event.endsAt && { endDate: date(event.endsAt) }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.location.venueName,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.location.street,
        addressLocality: event.location.city,
        addressRegion: event.location.state,
        postalCode: event.location.postalCode,
        addressCountry: "BR",
      },
      ...(event.location.coordinates && {
        geo: {
          "@type": "GeoCoordinates",
          latitude: event.location.coordinates.lat,
          longitude: event.location.coordinates.lng,
        },
      }),
    },
    organizer: { "@type": "Organization", name: event.organizer },
    offers: {
      "@type": "Offer",
      price: (event.price.amountInCents / 100).toFixed(2),
      priceCurrency: event.price.currency,
      availability: isFull ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
