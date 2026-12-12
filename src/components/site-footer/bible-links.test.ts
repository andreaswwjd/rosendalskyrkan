import { describe, expect, it } from 'vitest';

import { getBibleReadingLinks } from './bible-links';

describe('getBibleReadingLinks', () => {
  it('links Swedish references to the selected Bibeln.se edition', () => {
    expect(getBibleReadingLinks('Matt 11:2–11', 'B2026')).toEqual([{
      text: 'Matt 11:2–11',
      label: 'Matt 11:2–11',
      separator: '',
      href: 'https://www.bibeln.se/bibel/B2026/MAT.11.2-MAT.11.11',
    }]);
    expect(getBibleReadingLinks('1 Kor 4:1–5', 'B2000')?.[0].href)
      .toBe('https://www.bibeln.se/bibel/B2000/1CO.4.1-1CO.4.5');
    expect(getBibleReadingLinks('Ps 24', 'B2000')?.[0].href)
      .toBe('https://www.bibeln.se/bibel/B2000/PSA.24');
  });

  it('keeps split and cross-chapter readings accurate', () => {
    expect(getBibleReadingLinks('3 Mos 19:1–2, 13–18', 'B2000')?.map(link => link.href)).toEqual([
      'https://www.bibeln.se/bibel/B2000/LEV.19.1-LEV.19.2',
      'https://www.bibeln.se/bibel/B2000/LEV.19.13-LEV.19.18',
    ]);
    expect(getBibleReadingLinks('Joh 15:26–16:4', 'B2026')?.[0].href)
      .toBe('https://www.bibeln.se/bibel/B2026/JHN.15.26-JHN.16.4');
    expect(getBibleReadingLinks('Ps 145:13b–18', 'B2000')?.[0].href)
      .toBe('https://www.bibeln.se/bibel/B2000/PSA.145.13-PSA.145.18');
  });

  it('does not invent a direct link for an unknown book or reference shape', () => {
    expect(getBibleReadingLinks('Okänd 1:2', 'B2000')).toBeNull();
    expect(getBibleReadingLinks('Ps 24–25', 'B2000')).toBeNull();
  });
});
