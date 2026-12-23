import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { DarkModeButton } from './dark-mode-button';

describe('DarkModeButton', () => {
  afterEach(() => {
    localStorage.removeItem('isDarkMode');
    document.documentElement.classList.remove('my-app-dark');
  });

  it('tells assistive technology whether dark mode is on', async () => {
    localStorage.setItem('isDarkMode', 'true');
    await TestBed.configureTestingModule({
      imports: [DarkModeButton],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();
    const fixture = TestBed.createComponent(DarkModeButton);
    await fixture.whenStable();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-pressed')).toBe('true');

    button.click();
    await fixture.whenStable();

    expect(button.getAttribute('aria-pressed')).toBe('false');
  });
});
