import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { LanguageSwicherButton } from './language-swicher-button';

describe('LanguageSwicherButton', () => {
  afterEach(() => localStorage.removeItem('language'));

  it('shows every language name in full when the button is as narrow as on a phone', async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageSwicherButton],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();
    const fixture = TestBed.createComponent(LanguageSwicherButton);
    await fixture.whenStable();
    const select: HTMLElement = fixture.nativeElement.querySelector('p-select');
    select.style.width = '84px';

    select.click();
    await new Promise((resolve) => setTimeout(resolve, 300));

    const options = [...select.querySelectorAll('.p-select-option')];
    expect(options.length).toBe(3);
    for (const option of options) {
      const name = option.querySelector('div > div')!;
      const room =
        option.getBoundingClientRect().right - parseFloat(getComputedStyle(option).paddingRight);
      expect(name.getBoundingClientRect().right)
        .withContext(name.textContent!)
        .toBeLessThanOrEqual(room + 0.5);
    }
  });
});
