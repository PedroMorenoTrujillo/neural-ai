---
name: neural-react-native
description: Build, review and debug Neural React Native UI with @neural-ui/react-native, Expo, TSX, native accessibility, typed themes and controlled forms for Android and iOS. Use neural-native for Angular Native and neural-ui-react for React DOM.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.1.0"
  library-version: "0.1.0"
---

# Neural React Native

Identify the host by its imports. This skill targets the React Native renderer on Android and iOS. For ambiguous requests, check the installed package and the caller's screen before choosing examples.

1. Check the dependency graph with `npm ls @neural-ui/react-native react react-native`. Install with `npm install @neural-ui/react-native`. Compare the [peer requirements](references/integration.md) with the app. Do not silently change the Expo SDK.
2. Find the [component](references/components.md), read its declaration and start with its TSX example. Import named exports from the root or the exact public subpath. Check optional and required props and import types explicitly.
3. Compose React Native screens with native primitives. Keep text in Text, use the device keyboard and verify touch targets. Do not use DOM elements, Angular templates or CSS variables in the native renderer.
4. Choose one state owner. Pair a controlled prop with its declared callback or use an initial default when available. Preserve required labels, readonly behavior, loading and disabled states. Check nested item types before changing selection models.
5. Apply [typed tokens](references/tokens.md) through NeuTheme. Check light and dark surfaces, system font scaling, reduced motion, focus order and announcements on both platforms. Keep haptics optional.
6. Compile the screen with the project TypeScript configuration. Exercise the interaction on the target renderer. Report which platforms and devices were actually tested.

Use library `react-native` in neural-ui-mcp. Look up `@neural-ui/react-native/button` with symbol `NeuButton`, or request the `forms` and `theme` examples. A static usage check cannot prove native layout or gesture behavior.

[Documentation](https://react-native.neuralui.org/) · [Foundation](references/api/foundation.md) · [Haptics](references/api/haptics.md)
