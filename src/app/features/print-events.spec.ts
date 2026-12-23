import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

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
