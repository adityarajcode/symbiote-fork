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

## Maintainer release checklist

1. Check the package name and version on npm, confirm publishing access with `npm whoami`, and update the version and lockfile if needed.
2. Run the checks above from a clean checkout. The package should contain only the module, its declarations, README, LICENSE and package.json.
3. Run `npm publish --dry-run`. Review the contents and registry before running `npm publish --access public` with a publishing account. Both commands run the tests and build.
4. Tag the released commit with its version and include the changes in the GitHub release notes.
