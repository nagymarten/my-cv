import { RenderMode } from '@angular/ssr';

import { routes } from './app.routes';
import { serverRoutes } from './app.routes.server';

describe('serverRoutes', () => {
  it('lists every page, so that none gets the 404 of the catch-all', () => {
    expect(serverRoutes.map((route) => route.path)).toEqual(routes.map((route) => route.path!));
  });

  it('answers 404 for an unknown URL', () => {
    expect(serverRoutes.at(-1)).toEqual({ path: '**', renderMode: RenderMode.Server, status: 404 });
  });
});
