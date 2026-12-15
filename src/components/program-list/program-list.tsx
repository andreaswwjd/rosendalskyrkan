import { useId, useState } from "react";

import { TextLink } from "@/components/base/text-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { ProgramEvent, ProgramTag } from "@/pages/site/program-events";
import { programTags } from "@/pages/site/program-events";

interface ProgramProps {
  events: ProgramEvent[];
  title?: string;
  ground?: string;
  ink?: string;
}

const dateFormatter = new Intl.DateTimeFormat( "sv-SE", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
} );
const shortDateFormatter = new Intl.DateTimeFormat( "sv-SE", {
  day: "numeric", month: "long", timeZone: "UTC",
} );
const weekdayFormatter = new Intl.DateTimeFormat( "sv-SE", {
  weekday: "long", timeZone: "UTC",
} );
const swedishDateFormatter = new Intl.DateTimeFormat( "sv-SE", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Europe/Stockholm",
} );

const tagColors: Record<ProgramTag, string> = {
  Bibelkurs: "var(--color-program-bibelkurs)",
  "Äktenskapskurs": "var(--color-program-aktenskapskurs)",
  "Mässa / Gudstjänst": "var(--color-program-gudstjanst)",
};

function eventDate( date: string ): Date {
  return new Date( `${ date }T12:00:00Z` );
}

function upcomingEvents( events: ProgramEvent[] ): ProgramEvent[] {
  const today = swedishDateFormatter.format( new Date() );
  return events
    .filter( event => event.date >= today )
    .sort( ( a, b ) => `${ a.date }T${ a.time }`.localeCompare( `${ b.date }T${ b.time }` ) );
}

function nextSevenDays( events: ProgramEvent[] ): ProgramEvent[] {
  const today = swedishDateFormatter.format( new Date() );
  const end = eventDate( today );
  end.setUTCDate( end.getUTCDate() + 6 );
  const lastDay = end.toISOString().slice( 0, 10 );
  return upcomingEvents( events ).filter( event => event.date <= lastDay );
}

function EventTags( { tags }: { tags: ProgramTag[] } ) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Taggar">
      { tags.map( tag => (
        <span key={ tag } className="rounded-full px-3 py-1 text-small" style={ { backgroundColor: tagColors[tag] } }>{ tag }</span>
      ) ) }
    </div>
  );
}

function ProgramRow( { event }: { event: ProgramEvent } ) {
  const date = eventDate( event.date );
  return (
    <li className="grid gap-5 border-b border-current/20 py-8 lg:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] lg:gap-10 lg:py-10">
      <div>
        <time dateTime={ `${ event.date }T${ event.time }` } className="block text-h4">
          { dateFormatter.format( date ) } · { event.time }
        </time>
        <span className="text-small capitalize">{ weekdayFormatter.format( date ) }</span>
      </div>
      <div className="flex items-start gap-5">
        { event.image && <img src={ event.image.src } alt={ event.image.alt } loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-cover sm:h-24 sm:w-24" /> }
        <div className="flex min-w-0 flex-col items-start gap-3">
          <h3 className="m-0 text-h3">{ event.title }</h3>
          <p className="m-0 max-w-[48ch] text-large">{ event.description }</p>
          <p className="m-0 text-small">{ event.place }</p>
          <EventTags tags={ event.tags } />
          { event.action && <TextLink href={ event.action.href } underline="hover">{ event.action.label } →</TextLink> }
        </div>
      </div>
    </li>
  );
}

function CondencedRow( { event }: { event: ProgramEvent } ) {
  const date = eventDate( event.date );
  return (
    <AccordionItem value={ event.id } className="border-b border-current/20">
      <AccordionTrigger className="w-full gap-3 py-3 text-left font-normal hover:no-underline [&>svg]:hidden [&[data-state=open]>.program-plus]:rotate-45">
        <time dateTime={ `${ event.date }T${ event.time }` } className="w-24 shrink-0 text-small sm:w-28">
          { shortDateFormatter.format( date ) }<br />{ event.time }
        </time>
        { event.image && <img src={ event.image.src } alt={ event.image.alt } loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover" /> }
        <span className="min-w-0 flex-1">{ event.title }</span>
        <span className="program-plus shrink-0 text-h4 transition-transform duration-200 motion-reduce:transition-none" aria-hidden="true">+</span>
      </AccordionTrigger>
      <AccordionContent className="pb-4 pl-24 sm:pl-28 [&_p]:m-0">
        <div className="flex flex-col items-start gap-3">
          <EventTags tags={ event.tags } />
          <p>{ event.description }</p>
          <p className="text-small">{ event.place }</p>
          { event.action && <TextLink href={ event.action.href } underline="hover">{ event.action.label } →</TextLink> }
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export function ProgramCondenced( { events, title, ground, ink }: ProgramProps ) {
  const headingId = useId();
  const thisWeek = nextSevenDays( events );
  return (
    <section aria-labelledby={ headingId } className="flex h-full flex-col overflow-y-auto bg-background px-6 py-8 text-foreground sm:px-8 lg:px-10 lg:py-12" style={ { backgroundColor: ground, color: ink } }>
      <p className="m-0 mb-3 text-meta">PROGRAM</p>
      <h2 id={ headingId } className="m-0 mb-5 text-h3"> { title } </h2>
      { thisWeek.length > 0 ? (
        <Accordion type="multiple" className="border-t border-current/20">
          { thisWeek.map( event => <CondencedRow key={ event.id } event={ event } /> ) }
        </Accordion>
      ) : <p className="m-0 border-t border-current/20 py-5">Inga träffar planerade de närmaste sju dagarna.</p> }
    </section>
  );
}

export function ProgramList( { events }: ProgramProps ) {
  const headingId = useId();
  const [ activeTag, setActiveTag ] = useState<ProgramTag | "Alla">( "Alla" );
  const upcoming = upcomingEvents( events );
  const visible = activeTag === "Alla" ? upcoming : upcoming.filter( event => event.tags.includes( activeTag ) );

  return (
    <section data-header="solid" aria-labelledby={ headingId } className="bg-background px-[var(--grid-margin)] py-16 text-foreground lg:py-24">
      <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="m-0 mb-4 text-meta">Exempelprogram</p>
          <h2 id={ headingId } className="m-0 text-h2">Kommande träffar</h2>
        </div>
        <p className="m-0 max-w-[36ch] text-small">Datumen och aktiviteterna nedan är exempel. Kontakta oss för aktuellt program.</p>
      </div>
      { upcoming.length > 0 && (
        <div role="group" aria-label="Filtrera programmet efter tagg" className="mb-8 flex flex-wrap gap-2 lg:mb-12">
          { ( [ "Alla", ...programTags ] as const ).map( tag => (
            <button
              key={ tag } type="button" aria-pressed={ activeTag === tag }
              onClick={ () => setActiveTag( tag ) }
              className="rounded-full border border-current/30 px-4 py-2 text-small transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current aria-pressed:border-current aria-pressed:ring-2 aria-pressed:ring-current"
              style={ { backgroundColor: tag === "Alla" ? "var(--color-background)" : tagColors[tag] } }
            >{ tag }</button>
          ) ) }
        </div>
      ) }
      { visible.length > 0 ? (
        <ul className="m-0 list-none border-t border-current/20 p-0" aria-live="polite">
          { visible.map( event => <ProgramRow key={ event.id } event={ event } /> ) }
        </ul>
      ) : (
        <p className="border-t border-current/20 py-8" aria-live="polite">
          { upcoming.length === 0 ? "Inga kommande träffar finns i exempelprogrammet just nu." : "Inga kommande träffar med den taggen." }
        </p>
      ) }
    </section>
  );
}
