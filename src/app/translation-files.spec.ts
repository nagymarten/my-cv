import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';

import de from '../assets/i18n/de.json';
import en from '../assets/i18n/en.json';
import hu from '../assets/i18n/hu.json';
import { appConfig } from './app.config';

describe('The language files', () => {
  it('are requested under an address that no browser stored for a year', () => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()],
    });
    const translate = TestBed.inject(TranslateService);
    const http = TestBed.inject(HttpTestingController);

    for (const [language, file] of [
      ['en', en],
      ['de', de],
      ['hu', hu],
    ] as const) {
      translate.use(language);
      http.expectOne(`/assets/i18n/${language}.json?v=2`).flush(file);
      expect(translate.instant('FOOTER.RIGHTS')).toBe(file.FOOTER.RIGHTS);
    }
    http.verify();
  });
});
