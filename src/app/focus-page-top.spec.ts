import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ScrollTop } from 'primeng/scrolltop';

import { Handball } from './features/handball/handball';
import { It } from './features/it/it';
import { Header } from './shared/components/header/header';

describe('keyboard focus after going to the top', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideTranslateService()],
    });
  });

  it('can be taken by the header', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();

    fixture.nativeElement.focus();

    expect(document.activeElement).toBe(fixture.nativeElement);
  });

  for (const page of [It, Handball]) {
    it(`moves to the header on the scroll-to-top button of ${page.name}`, async () => {
      const header = document.body.appendChild(document.createElement('app-header'));
      header.tabIndex = -1;
      spyOn(window, 'scroll');
      const fixture = TestBed.createComponent<It | Handball>(page);
      await fixture.whenStable();
      fixture.debugElement.query(By.directive(ScrollTop)).componentInstance.checkVisibility(1000);
      await fixture.whenStable();
      const button: HTMLButtonElement = fixture.nativeElement.querySelector('p-scrolltop button');
      button.focus();

      button.click();

      expect(document.activeElement).toBe(header);
      header.remove();
    });
  }
});
