import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { App } from '../app';
import { Handball } from './handball/handball';
import { It } from './it/it';

/** Applies the print rules of the global stylesheet on screen; returns the undo. */
function applyPrintStyles(): () => void {
  const style = document.createElement('style');
  style.textContent = Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter((rule) => rule instanceof CSSMediaRule && rule.conditionText === 'print')
    .flatMap((rule) => Array.from((rule as CSSMediaRule).cssRules))
    .map((rule) => rule.cssText)
    .join('\n');
  document.body.append(style);
  return () => style.remove();
}

describe('printed CV page', () => {
  for (const [page, name] of [
    [It, 'HOME.IT.EVENTS.BSC.NAME'],
    [Handball, 'HOME.HANDBALL.EVENTS.SZEGED.NAME'],
  ] as const) {
    it(`shows events that were not scrolled to on ${page.name}`, async () => {
      await TestBed.configureTestingModule({
        imports: [page],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('en', { [name]: 'Event' });
      translate.use('en');
      const fixture = TestBed.createComponent<It | Handball>(page);
      fixture.nativeElement.style.marginTop = '5000px';
      await fixture.whenStable();
      const card = fixture.nativeElement.querySelector('p-card');
      expect(getComputedStyle(card).opacity).toBe('0');

      const undo = applyPrintStyles();
      const printed = getComputedStyle(card).opacity;
      undo();

      expect(printed).toBe('1');
    });
  }
});

describe('printed page layout', () => {
  const display = (element: Element) => getComputedStyle(element).display;

  it('leaves out the header, the footer and the scroll-to-top button', async () => {
    await TestBed.configureTestingModule({
      imports: [App, It],
      providers: [provideZonelessChangeDetection(), provideTranslateService(), provideRouter([])],
    }).compileComponents();
    const app = TestBed.createComponent(App);
    const page = TestBed.createComponent(It);
    await page.whenStable();
    // TestBed takes the first root out of the document when it creates the second.
    document.body.append(app.nativeElement);
    const parts = [
      app.nativeElement.querySelector('app-header'),
      app.nativeElement.querySelector('app-footer'),
      page.nativeElement.querySelector('p-scrolltop'),
    ];
    expect(parts.map(display)).not.toContain('');
    expect(parts.map(display)).not.toContain('none');

    const undo = applyPrintStyles();
    const printed = parts.map(display);
    undo();

    expect(printed).toEqual(['none', 'none', 'none']);
    app.nativeElement.remove();
  });

  for (const [page, event] of [
    [It, 'HOME.IT.EVENTS.BSC.NAME'],
    [Handball, 'HOME.HANDBALL.EVENTS.SZEGED.NAME'],
  ] as const) {
    it(`names the person above the title and keeps events whole on ${page.name}`, async () => {
      await TestBed.configureTestingModule({
        imports: [page],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('en', { [event]: 'Event' });
      translate.use('en');
      const fixture = TestBed.createComponent<It | Handball>(page);
      await fixture.whenStable();
      const element: HTMLElement = fixture.nativeElement;
      const name = element.querySelector('h1')!.previousElementSibling!;
      expect(name?.textContent?.trim()).toBe('Martin Nagy');
      expect(display(name)).toBe('none');

      const undo = applyPrintStyles();
      const printed = display(name);
      const split = Array.from(element.querySelectorAll('.p-timeline-event')).map(
        (row) => getComputedStyle(row).breakInside,
      );
      undo();

      expect(printed).toBe('block');
      expect(split.length).toBeGreaterThan(0);
      expect(new Set(split)).toEqual(new Set(['avoid']));
    });
  }
});
