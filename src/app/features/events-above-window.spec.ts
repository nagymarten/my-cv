import { provideZonelessChangeDetection, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Handball } from './handball/handball';
import { It } from './it/it';

const observed = () => new Promise((resolve) => setTimeout(resolve, 300));
const scrollTo = async (top: number) => {
  window.scrollTo({ top, behavior: 'instant' });
  await observed();
};

describe('CV event and the window edge', () => {
  let spacer: HTMLElement;
  let motion: HTMLStyleElement;

  beforeEach(() => {
    // Keeps the site's animation length on a computer that asks for reduced motion.
    motion = document.createElement('style');
    motion.textContent = '.reveal-on-scroll { animation-duration: 1000ms !important; }';
    document.body.append(motion);
    spacer = document.createElement('div');
    spacer.style.height = '20000px';
    document.body.append(spacer);
  });

  afterEach(() => {
    motion.remove();
    spacer.remove();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  /** Creates the page and returns the first event's card and marker. */
  async function create(
    page: Type<It | Handball>,
    name: string,
    place: (host: HTMLElement) => void,
  ) {
    await TestBed.configureTestingModule({
      imports: [page],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { [name]: 'Event' });
    translate.use('en');
    const fixture = TestBed.createComponent<It | Handball>(page);
    const host: HTMLElement = fixture.nativeElement;
    host.style.display = 'block';
    place(host);
    await fixture.whenStable();
    await observed();
    return [
      host.querySelector<HTMLElement>('p-card')!,
      host.querySelector<HTMLElement>('.p-timeline span.rounded-full')!,
    ];
  }

  /** Scrolls up to each element, all of which start above the window. */
  async function expectShownOnTheWayUp(elements: HTMLElement[]) {
    for (const element of elements) {
      expect(element.getBoundingClientRect().bottom).toBeLessThan(0);
    }
    for (const element of elements) {
      // Its lower half comes in over the window's top edge, as when scrolling up.
      const { top, height } = element.getBoundingClientRect();
      await scrollTo(window.scrollY + top + height / 2);

      expect(getComputedStyle(element).opacity).toBe('1');
      expect(element.classList).not.toContain('animate-enter');
    }
  }

  for (const [page, name] of [
    [It, 'HOME.IT.EVENTS.BSC.NAME'],
    [Handball, 'HOME.HANDBALL.EVENTS.SZEGED.NAME'],
  ] as const) {
    it(`is visible when the page is created below it on ${page.name}`, async () => {
      window.scrollTo({ top: 15000, behavior: 'instant' });
      const elements = await create(page, name, (host) => document.body.prepend(host));

      await expectShownOnTheWayUp(elements);
    });

    it(`is visible after one scroll jumped past it on ${page.name}`, async () => {
      const elements = await create(page, name, (host) => (host.style.paddingBottom = '20000px'));
      for (const element of elements) {
        expect(element.style.opacity).toBe('0');
      }

      await scrollTo(35000);

      await expectShownOnTheWayUp(elements);
    });

    it(`animates in from below and hides again below the window on ${page.name}`, async () => {
      const [card] = await create(page, name, (host) => (host.style.paddingBottom = '5000px'));
      expect(card.style.opacity).toBe('0');

      card.scrollIntoView({ block: 'center', behavior: 'instant' });
      await observed();
      expect(card.style.opacity).toBe('');
      expect(card.classList).toContain('animate-enter');

      await scrollTo(0);
      expect(card.style.opacity).toBe('0');
    });
  }
});
