# Installation and renderer boundary

Reviewed: Neural Native `0.1.0-beta.24`, Angular Native `0.34.0`, Angular `22.2.2`, TypeScript `6.0.3`. Use the app's generated tooling and lockfile.

For a new app, follow the official template:

```sh
npx create-expo-app@latest my-neural-app --template @ng-native/template@0.34.0
cd my-neural-app
npm install --save-exact @neural-ui/native@0.1.0-beta.24
```

In an existing compatible app only the last command is needed. Keep `@ng-native/components`, `device`, `fabric`, `icons` and the app's other framework packages aligned to the same compatible release. Use `react-native-svg` 15.15.4 on mobile or 15.16.0 with the prebuilt macOS host. Angular Native 0.33.x is also supported. Use Expo 58.1.2 and React Native 0.88.2 with Angular Native 0.34.0. React Native 0.86.3 lacks the UIManager callback the 0.34.0 iOS host requires. Keep Angular Native 0.33.x if the host still uses Expo 57.

The Angular Native 0.34.0 template uses Expo 58 and React Native 0.88. Preserve the generated runtime. For the combined consumer, use Expo 58.1.2 and React Native 0.88.2 with Neural Charts Native 0.1.0-beta.26. Install optional native modules with the template's Expo tooling so their versions match the application.

The strict SDK 58 fixture uses npm 11.21.0 and React 19.3.1. If npm 10 fails with an Arborist error, check framework peers first and use a compatible npm 11 release. If optional `react-dom` or `react-server-dom-webpack` packages cause a React peer conflict, align their patch version with the template's React version instead of changing React Native or bypassing peer checks.

Angular Native 0.34.0 also supports Angular 22.3. Keep all @angular packages on one compatible minor and patch version; do not mix compiler and runtime versions. The joint Native and Charts Native consumer is checked with Angular 22.3.0. The browser examples for this skill use Angular 22.2.2.

Framework services expose `available` as a signal in Angular Native 0.34.0: read `service.available()`, rather than testing the signal function itself. Neural Native's own `NeuHaptics.available` remains a boolean getter; follow the installed service's declaration.

There is no Neural global CSS stylesheet or mandatory Web provider to install. Compose `neu-theme` and the controls in the generated `App`; preserve its exported name and bootstrapping. Run the template's `npm start` workflow and open its compatible native host.

`@ng-native/web` 0.34.0 is a browser host for previews using `mount` and its Vite plugin. Use it for rapid interaction feedback, while retaining actual device verification for safe areas, native presentations, file selection and accessibility. Do not import `@angular/platform-browser` bootstrap as a substitute for the native app entry point.

Use the skill's [forms example](../examples/forms.ts) inside the app's screen/safe-area shell. Wrap the app with `SafeAreaProvider` and use `SafeAreaView` for content that must respect insets.

Official setup: https://ng-native.com/guide/getting-started
Library installation: https://native.neuralui.org/en/installation
