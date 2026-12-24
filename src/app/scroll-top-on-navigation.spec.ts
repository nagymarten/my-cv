import { Location } from '@angular/common';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { filter, firstValueFrom } from 'rxjs';

import { scrollTopOnNavigation } from './scroll-top-on-navigation';

@Component({ template: '<button>go</button>' })
class Page {}

describe('scroll position after a navigation', () => {
  let scrollTo: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([
          { path: '', component: Page },
          { path: 'it', component: Page },
        ]),
        scrollTopOnNavigation(),
      ],
    });
    scrollTo = spyOn(window, 'scrollTo');
  });

  it('stays after the first navigation of a page load', async () => {
    await RouterTestingHarness.create('/it');

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('jumps to the top after a later navigation from the app', async () => {
    const harness = await RouterTestingHarness.create('/');
    await harness.navigateByUrl('/it');

    expect(scrollTo.calls.allArgs() as unknown).toEqual([[{ top: 0, behavior: 'instant' }]]);
  });

  describe('keyboard focus', () => {
    let header: HTMLElement;

    beforeEach(() => {
      header = document.body.appendChild(document.createElement('app-header'));
      header.tabIndex = -1;
    });

    afterEach(() => header.remove());

    it('goes to the header when the focused control left with the old page', async () => {
      const harness = await RouterTestingHarness.create('/');
      harness.routeNativeElement!.querySelector('button')!.focus();

      await harness.navigateByUrl('/it');
      await harness.fixture.whenStable();

      expect(document.activeElement).toBe(header);
    });

    it('stays on a control that outlives the navigation', async () => {
      const harness = await RouterTestingHarness.create('/');
      const menu = header.appendChild(document.createElement('button'));
      menu.focus();

      await harness.navigateByUrl('/it');
      await harness.fixture.whenStable();

      expect(document.activeElement).toBe(menu);
    });
  });

  it('returns to the left position on Back and Forward', async () => {
    const scrollY = spyOnProperty(window, 'scrollY').and.returnValue(700);
    const harness = await RouterTestingHarness.create('/');
    await harness.navigateByUrl('/it');
    const router = TestBed.inject(Router);
    router.setUpLocationChangeListener();
    const location = TestBed.inject(Location);
    const travel = async (go: () => void) => {
      const end = firstValueFrom(router.events.pipe(filter((e) => e instanceof NavigationEnd)));
      go();
      await end;
      await harness.fixture.whenStable();
    };

    scrollY.and.returnValue(300);
    window.dispatchEvent(new Event('scroll'));
    // As a browser does: it moves the old page on popstate, before the app has replaced it.
    const clamp = () => {
      scrollY.and.returnValue(0);
      window.dispatchEvent(new Event('scroll'));
    };
    window.addEventListener('popstate', clamp, { once: true });

    scrollTo.calls.reset();
    await travel(() => location.back());
    expect(router.url).toBe('/');
    expect(scrollTo.calls.allArgs() as unknown).toEqual([[{ top: 700, behavior: 'instant' }]]);

    scrollTo.calls.reset();
    await travel(() => location.forward());
    expect(router.url).toBe('/it');
    expect(scrollTo.calls.allArgs() as unknown).toEqual([[{ top: 300, behavior: 'instant' }]]);
  });
});
