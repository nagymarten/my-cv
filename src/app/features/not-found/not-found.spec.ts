import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { NotFound } from './not-found';

describe('NotFound', () => {
  it('has one h1 with the translated title', async () => {
    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideTranslateService()],
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('de', { NOT_FOUND: { TITLE: 'Seite nicht gefunden' } });
    translate.use('de');

    const fixture = TestBed.createComponent(NotFound);
    await fixture.whenStable();

    const headings = fixture.nativeElement.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent.trim()).toBe('Seite nicht gefunden');
  });
});
