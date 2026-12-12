export type BibleVersion = 'B2000' | 'B2026';

export interface BibleReadingLink {
  text: string;
  label: string;
  href: string;
  separator: string;
}

// Swedish abbreviations adapted from the MIT-licensed book list at
// https://github.com/jaanonim/obsidian-youversion-linker/blob/master/data/books/sv.json
// The three-letter codes are also used in Bibeln.se passage URLs.
const bookCodes: Record<string, string> = {
  '1mos': 'GEN', '2mos': 'EXO', '3mos': 'LEV', '4mos': 'NUM', '5mos': 'DEU',
  jos: 'JOS', dom: 'JDG', rut: 'RUT', '1sam': '1SA', '2sam': '2SA',
  '1kung': '1KI', '2kung': '2KI', '1krön': '1CH', '2krön': '2CH',
  esra: 'EZR', neh: 'NEH', est: 'EST', ester: 'EST', job: 'JOB',
  ps: 'PSA', psaltaren: 'PSA', ords: 'PRO', ord: 'PRO', pred: 'ECC',
  hv: 'SNG', högav: 'SNG', jes: 'ISA', jer: 'JER', klag: 'LAM',
  hes: 'EZK', dan: 'DAN', hos: 'HOS', joel: 'JOL', amos: 'AMO',
  ob: 'OBA', jona: 'JON', mik: 'MIC', mika: 'MIC', nah: 'NAM',
  hab: 'HAB', sef: 'ZEP', hag: 'HAG', sak: 'ZEC', mal: 'MAL',
  matt: 'MAT', mark: 'MRK', luk: 'LUK', joh: 'JHN', apg: 'ACT',
  rom: 'ROM', '1kor': '1CO', '2kor': '2CO', gal: 'GAL', ef: 'EPH',
  fil: 'PHP', kol: 'COL', '1thess': '1TH', '2thess': '2TH',
  '1tim': '1TI', '2tim': '2TI', tit: 'TIT', filem: 'PHM',
  hebr: 'HEB', jak: 'JAS', '1pet': '1PE', '2pet': '2PE',
  '1joh': '1JN', '2joh': '2JN', '3joh': '3JN', jud: 'JUD', upp: 'REV',
};

const fullReference = /^(.+?)\s+(\d+)(?::(\d+)[a-z]?)?(?:\s*[–-]\s*(?:(\d+):)?(\d+)[a-z]?)?$/i;
const continuedReference = /^(?:(\d+):)?(\d+)[a-z]?(?:\s*[–-]\s*(?:(\d+):)?(\d+)[a-z]?)?$/i;

export function getBibleReadingLinks(reference: string, version: BibleVersion): BibleReadingLink[] | null {
  const chunks = reference.trim().split(/([,;]\s*)/);
  const first = chunks[0]?.trim().match(fullReference);
  if (!first) return null;

  const bookName = first[1];
  const bookCode = bookCodes[bookName.toLowerCase().replace(/[\s.]/g, '')];
  if (!bookCode) return null;

  let chapter = first[2];
  const result: BibleReadingLink[] = [];

  for (let index = 0; index < chunks.length; index += 2) {
    const text = chunks[index]?.trim();
    if (!text) return null;

    let verse: string | undefined;
    let endChapter: string | undefined;
    let endVerse: string | undefined;

    if (index === 0) {
      verse = first[3];
      endChapter = first[4];
      endVerse = first[5];
    } else {
      const continued = text.match(continuedReference);
      if (!continued) return null;
      if (continued[1]) chapter = continued[1];
      verse = continued[2];
      endChapter = continued[3];
      endVerse = continued[4];
    }

    // A chapter range needs a different URL shape; leave it to the source page.
    if (!verse && endVerse) return null;
    const start = `${bookCode}.${chapter}${verse ? `.${verse}` : ''}`;
    const end = endVerse ? `-${bookCode}.${endChapter || chapter}.${endVerse}` : '';
    const label = index === 0 ? text : `${bookName} ${chapter}:${text}`;
    result.push({
      text,
      label,
      separator: index === 0 ? '' : chunks[index - 1],
      href: `https://www.bibeln.se/bibel/${version}/${start}${end}`,
    });
  }

  return result;
}
