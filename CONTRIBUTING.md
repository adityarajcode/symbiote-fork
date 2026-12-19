# Contributing to Symbiote

Use Node.js 24 and npm. From the repository root, run the following commands.

```sh
npm ci
npx playwright install chromium
npm test
npm run build
npm pack --dry-run
```

On Linux, use `npx playwright install --with-deps chromium` if browser libraries are missing. To use an existing Chromium installation, set `CHROMIUM_PATH` to its executable path.

Keep the browser module dependency-free and usable directly from HTML. Update the declarations and README when changing the API. Add a regression test for fixes. For visual changes, include the browser, viewport size and steps to reproduce. Test both directions, rapid clicks and reduced motion.

## Publishing from GitHub

For the first release, verify the five files with `npm pack --dry-run` and publish once from an authenticated checkout with `npm publish --access public`. In the npm package settings, add GitHub Actions as a trusted publisher with owner `vishalx0707`, repository `symbiote`, workflow `publish.yml`, no environment, and publish permission. No npm token is needed in GitHub.

For subsequent releases, open [New release](https://github.com/vishalx0707/symbiote/releases/new) on GitHub. Select a reviewed commit on main, create a new stable tag such as `v1.0.1` higher than the current npm version, add notes and publish the release. The workflow takes the version from the tag in a temporary checkout. It does not commit a version bump to main.

Drafts, prereleases and ordinary pushes do not publish. Check the [publish run](https://github.com/vishalx0707/symbiote/actions/workflows/publish.yml) and verify the version on npm. A failed run leaves the GitHub release visible. Check npm before retrying because published versions cannot be reused.
