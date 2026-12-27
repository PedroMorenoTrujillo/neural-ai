# Installation and configuration

Baseline: @neural-ui/core **2.6.0**, Angular/CDK **22**. Inspect the application's existing versions before installing. Check the resolved peer ranges against the existing Angular major before accepting the lockfile.

In an existing Angular 22 application:

```sh
npm install @neural-ui/core
npm ls @neural-ui/core @angular/core @angular/common @angular/forms @angular/router @angular/cdk
```

The published peers also require @schematics/angular and @angular-devkit/schematics in the 22.x range; these normally come with Angular CLI. Respect the package peer ranges and use compatible Angular packages. Never resolve conflicts with --force or --legacy-peer-deps. The repository's integration fixture pins all Angular packages to 22.2.2 and TypeScript to 6.0.3; that is the tested toolchain, not a promise about every 22.x release.

Install `libphonenumber-js@^1.13.16` in applications that import Phone Input from `@neural-ui/core/phone-input`. Core declares it as an optional peer because the other components can be used without it.

For `@neural-ui/core/qr-code` install `uqr@^0.1.3`. For `@neural-ui/core/data-importer` install `read-excel-file@^9.3.26`. Keep both dependencies optional for consumers of unrelated entrypoints.

Load the global stylesheet once in the Angular build's global SCSS:

```scss
@use '@neural-ui/core/styles' as *;
```

Do not also register it a second time via a schematic. The ng-add schematic is available, but this skill tests the manual path. In a CSS-only application, create a global SCSS file and register it in angular.json. Shared overlay styles are included by the public style entrypoint.

Import components into the standalone component that owns the template. Follow [the generated API index](api/index.md), rather than importing UI components from the root barrel. For example the verified [forms example](../examples/forms.ts) uses /input, /select and /button.

For `@neural-ui/core/pdf-viewer`, install `pdfjs-dist@6.5.438`. Serve its matching `build/pdf.worker.min.mjs` from the application origin as JavaScript. Bind that URL to `workerSrc` and pass a Blob or Uint8Array as `source`. For `@neural-ui/core/barcode-scanner`, install `@zxing/library@^0.21.3`. Request camera access only on user action and keep image selection available when camera access is denied. Neither peer is needed for unrelated components.

Basic components need no global Neural provider. The optional provideNeuralUI root export configures locale, timeZone, now and theme.preset; see [the root configuration contract](api/core.md). Do not invent a theme mode option in that provider.

Core supplies structural icon fallbacks. For application icons, project SVG where the component supports projection or integrate the public provideNeuIconResolver from [foundation](api/foundation.md). A random icon string does not install an icon catalog. Neural Icons is a separate optional package; it is not a dependency of this skill or its examples.

Source: [official v2 installation](https://ui.neuralui.org/v2/en/getting-started/installation).
