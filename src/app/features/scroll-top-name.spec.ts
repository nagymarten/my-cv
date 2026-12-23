import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { ScrollTop } from 'primeng/scrolltop';

import { Handball } from './handball/handball';
import { It } from './it/it';

describe('scroll-to-top button', () => {
  for (const page of [It, Handball]) {
    it(`is named in the current language on ${page.name}`, async () => {
      await TestBed.configureTestingModule({
        imports: [page],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('de', { A11Y: { SCROLL_TOP: 'Nach oben' } });
      translate.use('de');
      const fixture = TestBed.createComponent<It | Handball>(page);
      await fixture.whenStable();

      fixture.debugElement.query(By.directive(ScrollTop)).componentInstance.checkVisibility(1000);
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('p-scrolltop button');
      expect(button.getAttribute('aria-label')).toBe('Nach oben');
    });
  }
});
