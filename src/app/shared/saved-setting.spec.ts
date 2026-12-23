import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { App } from '../app';

describe('App when the browser blocks site data', () => {
  afterEach(() => document.documentElement.classList.remove('my-app-dark'));

  it('starts, and the theme and language can still be changed', async () => {
    spyOnProperty(window, 'localStorage', 'get').and.throwError(
      new DOMException('Access is denied for this document.', 'SecurityError'),
    );
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideTranslateService()],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const isDark = () => document.documentElement.classList.contains('my-app-dark');
    const before = isDark();

    page.querySelector<HTMLElement>('app-dark-mode-button button')!.click();
    expect(isDark()).toBe(!before);

    page.querySelector<HTMLElement>('app-language-swicher-button p-select')!.click();
    await fixture.whenStable();
    const german = Array.from(document.querySelectorAll<HTMLElement>('.p-select-option')).find(
      (option) => option.textContent?.includes('Deutsch'),
    );
    german!.click();
    await fixture.whenStable();
    expect(TestBed.inject(TranslateService).getCurrentLang()).toBe('de');
  });
});
