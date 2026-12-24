import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Handball } from './handball/handball';
import { It } from './it/it';

const observed = () => new Promise((resolve) => setTimeout(resolve, 300));

/** Applies the reduced-motion rules of the global stylesheet; returns the undo. */
function applyReducedMotionStyles(): () => void {
  const style = document.createElement('style');
  style.textContent = Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter(
      (rule) =>
        rule instanceof CSSMediaRule && rule.conditionText === '(prefers-reduced-motion: reduce)',
    )
    .flatMap((rule) => Array.from((rule as CSSMediaRule).cssRules))
    .map((rule) => rule.cssText)
    .join('\n');
  document.body.append(style);
  return () => style.remove();
}

describe('CV page with reduced motion', () => {
  let undo: () => void;

  beforeEach(() => (undo = applyReducedMotionStyles()));
  afterEach(() => {
    undo();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  for (const [page, name] of [
    [It, 'HOME.IT.EVENTS.BSC.NAME'],
    [Handball, 'HOME.HANDBALL.EVENTS.SZEGED.NAME'],
  ] as const) {
    it(`does not animate cards or scrolling on ${page.name}`, async () => {
      await TestBed.configureTestingModule({
        imports: [page],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('en', { [name]: 'Event' });
      translate.use('en');
      const fixture = TestBed.createComponent<It | Handball>(page);
      await fixture.whenStable();

      const card = fixture.nativeElement.querySelector('p-card');
      card.classList.add('animate-enter', 'animate-duration-1000');
      expect(getComputedStyle(card).animationDuration).toBe('0.001s');

      expect(getComputedStyle(document.documentElement).scrollBehavior).toBe('auto');
      const scroll = spyOn(window, 'scroll');
      fixture.nativeElement.style.display = 'block';
      fixture.nativeElement.style.paddingBottom = '5000px';
      window.scrollTo({ top: 1000, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
      fixture.nativeElement.querySelector('p-scrolltop button').click();
      expect(scroll.calls.mostRecent().args[0] as unknown).toEqual({ top: 0, behavior: 'auto' });
    });

    it(`shows an event scrolled into view at once on ${page.name}`, async () => {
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
      host.style.margin = '2000px 0 5000px';
      await fixture.whenStable();
      await observed();
      const card = host.querySelector<HTMLElement>('p-card')!;
      expect(card.style.opacity).toBe('0');

      card.scrollIntoView({ block: 'center', behavior: 'instant' });
      await observed();

      expect(getComputedStyle(card).opacity).toBe('1');
      expect(card.classList).not.toContain('animate-enter');
    });
  }
});
