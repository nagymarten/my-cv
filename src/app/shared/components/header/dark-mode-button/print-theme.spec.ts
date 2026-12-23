import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { DarkModeButton } from './dark-mode-button';

describe('theme while printing', () => {
  const isDark = () => document.documentElement.classList.contains('my-app-dark');

  afterEach(() => {
    localStorage.removeItem('isDarkMode');
    document.documentElement.classList.remove('my-app-dark');
  });

  for (const dark of [true, false]) {
    it(`is light, then ${dark ? 'dark' : 'light'} again`, async () => {
      localStorage.setItem('isDarkMode', String(dark));
      await TestBed.configureTestingModule({
        imports: [DarkModeButton],
        providers: [provideZonelessChangeDetection(), provideTranslateService()],
      }).compileComponents();
      await TestBed.createComponent(DarkModeButton).whenStable();
      expect(isDark()).toBe(dark);

      window.dispatchEvent(new Event('beforeprint'));
      expect(isDark()).toBe(false);

      window.dispatchEvent(new Event('afterprint'));
      expect(isDark()).toBe(dark);
      expect(localStorage.getItem('isDarkMode')).toBe(String(dark));
    });
  }
});
