import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { singleSlashUrl } from './app/single-slash-url';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set({
    'Content-Security-Policy': "frame-ancestors 'none'",
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
  });
  next();
});

// Angular SSR answers 500 (NG05702) to a path that starts with two slashes.
app.use((req, res, next) => {
  const url = singleSlashUrl(req.url);
  if (url) {
    res.redirect(301, url);
    return;
  }
  next();
});

// Only these build outputs carry a content hash in their name.
const hashedFile = /[\\/](?:(?:chunk|main|polyfills|styles)-|media[\\/][\w-]+-)[A-Z0-9]{8}\.\w+$/;

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    index: false,
    redirect: false,
    setHeaders: (res, path) => {
      res.setHeader(
        'Cache-Control',
        hashedFile.test(path) ? 'public, max-age=31536000, immutable' : 'no-cache',
      );
    },
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

// Express's own error page shows the stack unless NODE_ENV is production.
type HttpError = Error & { status?: number; headers?: Record<string, string> };
app.use(
  (err: HttpError, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err);
    if (res.headersSent) {
      next(err);
      return;
    }
    res.set(err.headers ?? {}).sendStatus(err instanceof URIError ? 400 : (err.status ?? 500));
  },
);

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
