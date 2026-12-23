import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { Handball } from './handball/handball';
import { It } from './it/it';

describe('event card more than twice as tall as the window', () => {
  for (const [page, name] of [
    [It, 'HOME.IT.EVENTS.BSC.NAME'],
    [Handball, 'HOME.HANDBALL.EVENTS.SZEGED.NAME'],
  ] as const) {
    it(`appears when it fills the window on ${page.name}`, async () => {
      await TestBed.configureTestingModule({
        imports: [page],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      const translate = TestBed.inject(TranslateService);
      translate.setTranslation('en', { [name]: 'Event' });
      translate.use('en');
      const fixture = TestBed.createComponent<It | Handball>(page);
      await fixture.whenStable();
      const card: HTMLElement = fixture.nativeElement.querySelector('p-card');
      card.style.display = 'block';
      card.style.height = `${window.innerHeight * 3}px`;
      card.scrollIntoView({ behavior: 'instant' });

      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(card.style.opacity).toBe('');
    });
  }
});
