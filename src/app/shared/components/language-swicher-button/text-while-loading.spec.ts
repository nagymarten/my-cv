import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';

import de from '../../../../assets/i18n/de.json';
import en from '../../../../assets/i18n/en.json';
import hu from '../../../../assets/i18n/hu.json';
import { appConfig } from '../../../app.config';
import { Projects } from '../../../features/projects/projects';
import { LanguageSwicherButton } from './language-swicher-button';

describe('Page text while a language file loads', () => {
  const address = (language: string) => `/assets/i18n/${language}.json?v=2`;
  let http: HttpTestingController;

  beforeEach(() => {
    document.documentElement.lang = 'en';
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()],
    });
    TestBed.inject(TranslateService);
    http = TestBed.inject(HttpTestingController);
    http.expectOne(address('en')).flush(en);
  });

  afterEach(() => {
    localStorage.removeItem('language');
  });

  async function open(saved: string) {
    localStorage.setItem('language', saved);
    const button = TestBed.createComponent(LanguageSwicherButton);
    await button.whenStable();
    return button.componentInstance;
  }

  async function pageText() {
    const page = TestBed.createComponent(Projects);
    await page.whenStable();
    return async () => {
      await page.whenStable();
      return page.nativeElement.textContent.trim();
    };
  }

  it('stays English until the saved language has arrived', async () => {
    await open('hu');
    const text = await pageText();

    expect(await text()).toBe(en.PROJECTS.EMPTY);
    expect(document.documentElement.lang).toBe('en');

    http.expectOne(address('hu')).flush(hu);

    expect(await text()).toBe(hu.PROJECTS.EMPTY);
    expect(document.documentElement.lang).toBe('hu');
  });

  it('stays English when the file of the saved language cannot load', async () => {
    await open('hu');
    const text = await pageText();

    http.expectOne(address('hu')).error(new ProgressEvent('error'));

    expect(await text()).toBe(en.PROJECTS.EMPTY);
    expect(document.documentElement.lang).toBe('en');
  });

  it('ends in the language picked last, whichever file arrives last', async () => {
    const button = await open('en');
    const text = await pageText();

    button.onLanguageChange({ value: { name: 'Deutsch', code: 'de' } });
    button.onLanguageChange({ value: { name: 'Magyar', code: 'hu' } });
    http.expectOne(address('hu')).flush(hu);
    http.expectOne(address('de')).flush(de);

    expect(await text()).toBe(hu.PROJECTS.EMPTY);
    expect(document.documentElement.lang).toBe('hu');
  });
});
