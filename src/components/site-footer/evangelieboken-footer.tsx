import { useEffect, useState } from 'react';

import { TextLink } from '@/components/base/text-link';
import { cn } from '@/lib/utils';

import { getBibleReadingLinks } from './bible-links';
import type { BibleVersion } from './bible-links';
import type { SiteFooterProps } from './site-footer';

const NEXT_HOLIDAY_URL = 'https://evangelieboken.se/api/v1/holidays/next';
const EVANGELIEBOKEN_URL = 'https://evangelieboken.se/';

type ReadingKey = 'gt' | 'epistel' | 'evangelium' | 'psaltaren';

interface Holiday {
  date: string;
  name: string;
  rubric?: string;
  reading_label?: string;
  readings?: Partial<Record<ReadingKey, string>>;
}

const readingNames: Record<ReadingKey, string> = {
  gt: 'Gamla testamentet',
  epistel: 'Epistel',
  evangelium: 'Evangelium',
  psaltaren: 'Psaltaren',
};

function parseHoliday(value: unknown): Holiday {
  if (!value || typeof value !== 'object') throw new Error('Invalid holiday');
  const data = value as Record<string, unknown>;
  if (typeof data.name !== 'string' || !data.name.trim() ||
      typeof data.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new Error('Invalid holiday');
  }

  const readings = data.readings && typeof data.readings === 'object' && !Array.isArray(data.readings)
    ? data.readings as Record<string, unknown>
    : {};

  return {
    date: data.date,
    name: data.name,
    rubric: typeof data.rubric === 'string' ? data.rubric : undefined,
    reading_label: typeof data.reading_label === 'string' ? data.reading_label : undefined,
    readings: Object.fromEntries(
      (Object.keys(readingNames) as ReadingKey[])
        .filter(key => typeof readings[key] === 'string' && readings[key])
        .map(key => [key, readings[key] as string]),
    ),
  };
}

function formatDate(date: string): string {
  // The API gives a calendar date, so format it without shifting it across time zones.
  return new Intl.DateTimeFormat('sv-SE', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));
}

export function EvangeliebokenFooter({ contact, address, legal, social, copyright, className = '' }: SiteFooterProps) {
  const [holiday, setHoliday] = useState<Holiday | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [bibleVersion, setBibleVersion] = useState<BibleVersion>('B2000');

  useEffect(() => {
    const controller = new AbortController();
    async function loadHoliday() {
      try {
        const response = await fetch(NEXT_HOLIDAY_URL, { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Holiday request failed');
        const nextHoliday = parseHoliday(await response.json());
        if (!controller.signal.aborted) {
          setHoliday(nextHoliday);
          setStatus('ready');
        }
      } catch {
        if (!controller.signal.aborted) setStatus('error');
      }
    }
    void loadHoliday();
    return () => controller.abort();
  }, []);

  const readings = holiday
    ? (Object.keys(readingNames) as ReadingKey[]).filter(key => holiday.readings?.[key])
    : [];

  return (
    // <footer className={cn('bg-background text-foreground', className)}>
    <footer className={ cn( 'bg-foreground px-[var(--grid-margin)] pb-[30px] pt-[120px] text-background', className ) }>
      <div className="bg-primary px-[var(--grid-margin-base)] py-16 text-primary-foreground lg:py-24">
        <div className="mx-auto max-w-[var(--max-page-width)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/25 pb-5 text-small">
            <p className="m-0">Kyrkoåret · nästa helgdag</p>
            <span className="opacity-70">Ur Evangelieboken</span>
          </div>

          {status === 'ready' && holiday ? (
            <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-[var(--grid-gutter)]">
              <div className="lg:col-span-6">
                <time dateTime={holiday.date} className="text-small opacity-75">{formatDate(holiday.date)}</time>
                <h2 className="m-0 mt-5 text-h2">{holiday.name}</h2>
                {holiday.rubric && <p className="m-0 mt-5 text-large">{holiday.rubric}</p>}
                <TextLink href={EVANGELIEBOKEN_URL} className="mt-8 inline-flex text-small" target="_blank" rel="noopener noreferrer">
                  Läs mer på Evangelieboken.se ↗
                </TextLink>
              </div>

              {readings.length > 0 && (
                <div className="lg:col-span-5 lg:col-start-8">
                  <p className="m-0 text-small opacity-75">{holiday.reading_label || 'Bibeltexter'}</p>
                  <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Bibelöversättning">
                    {([
                      ['B2000', 'Bibel 2000'],
                      ['B2026', 'NT 2026'],
                    ] as const).map(([version, label]) => (
                      <button
                        key={version}
                        type="button"
                        aria-pressed={bibleVersion === version}
                        onClick={() => setBibleVersion(version)}
                        className={cn(
                          'rounded-full border border-current px-4 py-2 text-small transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                          bibleVersion === version ? 'bg-primary-foreground text-primary' : 'hover:bg-primary-foreground/10',
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {bibleVersion === 'B2026' && (
                    <p className="m-0 mt-3 text-small opacity-75">Gamla testamentet läses i Bibel 2000.</p>
                  )}
                  <dl className="m-0 mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
                    {readings.map(key => {
                      const reference = holiday.readings?.[key] || '';
                      const links = getBibleReadingLinks(reference, bibleVersion);
                      return (
                        <div key={key} className="flex justify-between gap-4 border-t border-current/25 py-3 first:border-t-0 sm:block lg:flex">
                          <dt className="text-small opacity-75">{readingNames[key]}</dt>
                          <dd className="m-0 text-right sm:text-left lg:text-right">
                            {links ? links.map((link, index) => (
                              <span key={index}>
                                {link.separator}
                                <TextLink
                                  href={link.href}
                                  aria-label={`${link.label} i ${bibleVersion === 'B2000' ? 'Bibel 2000' : 'Bibel 2026'} på Bibeln.se (öppnas i ny flik)`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {link.text}
                                </TextLink>
                              </span>
                            )) : (
                              <TextLink href={`${EVANGELIEBOKEN_URL}${holiday.date}`} target="_blank" rel="noopener noreferrer">
                                {reference}
                              </TextLink>
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              )}
            </div>
          ) : (
            <div className="pt-10" role="status" aria-live="polite">
              <p className="m-0 text-h4">{status === 'loading' ? 'Hämtar nästa helgdag…' : 'Nästa helgdag kunde inte hämtas just nu.'}</p>
              {status === 'error' && <TextLink href={EVANGELIEBOKEN_URL} className="mt-5 inline-flex text-small" target="_blank" rel="noopener noreferrer">Se helgdagarna på Evangelieboken.se ↗</TextLink>}
            </div>
          )}
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-5 pt-5 text-small [border-top:1px_solid_color-mix(in_srgb,currentColor_20%,transparent)] lg:grid lg:grid-cols-12 lg:gap-[var(--grid-gutter)]">
        <p className="m-0 lg:col-span-6">
          <span className="opacity-50">{ address.label }</span>
          { address.lines.map( ( line, i ) => <span key={ i }> · { line }</span> ) }
          { address.action && <span> · { address.action }</span> }
        </p>
        <div className="flex flex-wrap gap-x-[30px] gap-y-5 lg:col-span-6">
          { legal }
          { social }
          <p className="m-0 basis-full lg:ml-auto lg:basis-auto">{ copyright }</p>
        </div>
      </div>
    </footer>
  );
}
