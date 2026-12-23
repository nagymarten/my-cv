import de from '../assets/i18n/de.json';
import en from '../assets/i18n/en.json';
import hu from '../assets/i18n/hu.json';

const monthYear = (months: string) => `(${months}) \\d{4}`;

const enMonth = monthYear(
  'January|February|March|April|May|June|July|August|September|October|November|December',
);
const deMonth = monthYear(
  'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember',
);
const huMonth =
  '\\d{4}\\. (január|február|március|április|május|június|július|augusztus|szeptember|október|november|december)';

describe('CV event dates', () => {
  for (const [language, file, month, now] of [
    ['en', en, enMonth, 'Present'],
    ['de', de, deMonth, 'heute'],
    ['hu', hu, huMonth, 'jelenleg'],
  ] as const) {
    it(`are all written the same way in ${language}`, () => {
      const form = new RegExp(`^(\\d{4}|${month}( – (${month}|${now}))?)$`);
      const events: { DATE: string }[] = [
        ...Object.values(file.HOME.IT.EVENTS),
        ...Object.values(file.HOME.HANDBALL.EVENTS),
      ];

      expect(events.map((event) => event.DATE).filter((date) => !form.test(date))).toEqual([]);
    });
  }

  it('run from July 2025 until now for the current club', () => {
    expect([en, de, hu].map((file) => file.HOME.HANDBALL.EVENTS.OV_HELSINGBORG.DATE)).toEqual([
      'July 2025 – Present',
      'Juli 2025 – heute',
      '2025. július – jelenleg',
    ]);
  });
});
