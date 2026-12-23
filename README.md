# MyCv

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running the SSR server

After a build, start the Node server (port `4000`, or `PORT`):

```bash
NG_ALLOWED_HOSTS=example.com,www.example.com npm run serve:ssr:my_cv
```

`NG_ALLOWED_HOSTS` must list the site's domain: comma-separated hostnames, without scheme or port
(`localhost` for a local run). Without it the server sends an empty client-side shell, and a request
for a host that is not on the list gets `400 Bad Request`.

Behind a reverse proxy that adds `X-Forwarded-For` or other `X-Forwarded-*` headers, the server also
sends the empty shell until each of those headers is trusted, for example
`NG_TRUST_PROXY_HEADERS=x-forwarded-for,x-forwarded-host,x-forwarded-proto`. Trust only headers that
your proxy sets itself.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Screenshots

Before and after pictures of a changed screen come from a shared Claude Code command, not from a
script in this repo:

```bash
python -I ~/.claude/skills/issue-ship/scripts/web_shots.py --worktree <worktree> \
  --base <the PR's base branch> --screens <screens file> --out <folder outside the repo>
```

The screens file is described in `~/.claude/skills/issue-ship/references/web-shots.md`. The command
runs headless and needs committed changes. Run `npm ci` in the worktree first, and
`npm run playwright:install` once per machine for the browser. It starts `ng serve` from
`.claude/launch.json` on a free port, which replaces both `4200`s there because Angular ignores
`PORT`. The entry passes `--prebundle=false`: with prebundling, two runs in one worktree share
Vite's dependency cache, and one of them can photograph an error page.

This repository is public, so its pictures are too: take only public pages, with test data only.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
