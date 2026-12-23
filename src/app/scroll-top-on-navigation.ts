import { inject, provideEnvironmentInitializer } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

/** Starts each page opened by a link or by code at its top; Back, Forward and reload stay the browser's. */
export function scrollTopOnNavigation() {
  // Not withInMemoryScrolling: it takes scroll restoration from the browser and scrolls smoothly.
  return provideEnvironmentInitializer(() => {
    const router = inject(Router);
    let toTop = false;
    router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        // Not yet navigated on the first navigation, which also keeps this off the server.
        toTop = router.navigated && event.navigationTrigger === 'imperative';
      } else if (event instanceof NavigationEnd && toTop) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  });
}
