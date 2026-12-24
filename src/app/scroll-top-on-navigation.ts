import {
  afterNextRender,
  DestroyRef,
  inject,
  Injector,
  provideEnvironmentInitializer,
} from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

import { focusPageTop } from './focus-page-top';

/** Starts a page opened by a link or by code at its top; Back and Forward return to where it was left. */
export function scrollTopOnNavigation() {
  // Not withInMemoryScrolling: it takes restoration on reload from the browser and scrolls smoothly.
  return provideEnvironmentInitializer(() => {
    const router = inject(Router);
    const injector = inject(Injector);
    const positions = new Map<string, number>();
    let shown = '';
    let next = '';
    let leaving = false;
    let toTop = false;
    let returnTo: number | undefined;

    if (typeof window !== 'undefined') {
      const save = () => {
        if (!leaving) positions.set(shown, window.scrollY);
      };
      // The browser scrolls the old page on popstate, before the app has replaced it.
      const hold = () => (leaving = true);
      window.addEventListener('scroll', save, { passive: true });
      window.addEventListener('popstate', hold);
      inject(DestroyRef).onDestroy(() => {
        window.removeEventListener('scroll', save);
        window.removeEventListener('popstate', hold);
      });
    }

    router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        // Not yet navigated on the first navigation, which also keeps this off the server.
        toTop = router.navigated && event.navigationTrigger === 'imperative';
        if (toTop) positions.set(shown, window.scrollY);
        next = `${event.restoredState?.navigationId ?? event.id} ${event.url}`;
        returnTo = event.navigationTrigger === 'popstate' ? positions.get(next) : undefined;
      } else if (event instanceof NavigationEnd) {
        shown = next;
        leaving = false;
        if (toTop) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          // A control that left with the old page would send the next Tab to the footer.
          afterNextRender(
            () => {
              if (document.activeElement === document.body) focusPageTop();
            },
            { injector },
          );
        } else if (returnTo !== undefined) {
          const top = returnTo;
          afterNextRender(() => window.scrollTo({ top, behavior: 'instant' }), { injector });
        }
      }
    });
  });
}
