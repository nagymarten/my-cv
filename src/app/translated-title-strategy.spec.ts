import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { TranslatedTitleStrategy } from './translated-title-strategy';

@Component({ template: '' })
class Page {}

describe('TranslatedTitleStrategy', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideTranslateService(),
        provideRouter([
          { path: '', component: Page },
          { path: 'it', component: Page, title: 'IT.TITLE' },
        ]),
        { provide: TitleStrategy, useClass: TranslatedTitleStrategy },
      ],
    });
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { IT: { TITLE: 'Experience' } });
    translate.setTranslation('de', { IT: { TITLE: 'Erfahrung' } });
    translate.use('en');
  });

  it('names the page in the current language and follows a language change', async () => {
    await RouterTestingHarness.create('/it');
    expect(TestBed.inject(Title).getTitle()).toBe('Experience | Martin Nagy');

    TestBed.inject(TranslateService).use('de');
    expect(TestBed.inject(Title).getTitle()).toBe('Erfahrung | Martin Nagy');
  });

  it('uses the name alone for a route without a title', async () => {
    const harness = await RouterTestingHarness.create('/it');
    await harness.navigateByUrl('/');
    TestBed.inject(TranslateService).use('de');

    expect(TestBed.inject(Title).getTitle()).toBe('Martin Nagy');
  });
});
