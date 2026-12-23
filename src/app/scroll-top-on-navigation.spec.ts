import { Location } from '@angular/common';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { filter, firstValueFrom } from 'rxjs';

import { scrollTopOnNavigation } from './scroll-top-on-navigation';

@Component({ template: '' })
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

  it('stays after Back', async () => {
    const harness = await RouterTestingHarness.create('/');
    await harness.navigateByUrl('/it');
    const router = TestBed.inject(Router);
    router.setUpLocationChangeListener();
    scrollTo.calls.reset();

    const back = firstValueFrom(router.events.pipe(filter((e) => e instanceof NavigationEnd)));
    TestBed.inject(Location).back();
    await back;

    expect(router.url).toBe('/');
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
