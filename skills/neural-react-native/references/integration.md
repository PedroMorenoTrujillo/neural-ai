# Integrating Neural React Native

## Dependencies and runtime

Install in the mobile app with `npm install @neural-ui/react-native`. Check the resolved versions with `npm ls @neural-ui/react-native react react-native react-native-svg react-native-safe-area-context expo-document-picker`.

The 0.1.0 peer contract requires React ^19.3.1, React Native ^0.88.2, react-native-svg 15.15.4, react-native-safe-area-context ^5.11.1 and expo-document-picker 57.0.3 or ^58.0.0. Use the compatible Expo installer in Expo projects and verify peer ranges before changing native dependencies. Rebuild the app when native modules change. Follow the app's safe-area provider and navigation conventions.

## State, callbacks and accessible names

Use named imports from the root or the component path. [Button](api/button.md) requires `label` and takes `onPressed` with a GestureResponderEvent. The underlying React Native Pressable uses a different callback name. An accessibilityLabel can refine the announcement but does not replace the required label. Loading disables activation.

See [controlled forms](../examples/forms.tsx) for `value` with `onValueChange`, `checked` with `onCheckedChange`, and the lowercase `readonly` prop. Only pass readonly where declared. For initial state choose the documented default prop. For controlled state update the owner in the change callback. Keep disabled, invalid, touched and readonly separate. Preserve the array model of Listbox and ToggleButtonGroup. Kanban accepts either cards or defaultCards and exposes onCardMove. Check both selection and dismissal with a hardware keyboard and assistive technology.

## Themes and native feedback

Use [NeuTheme and NeuThemeScope](../examples/theme.tsx) with [NeuTokens](tokens.md). Pass numbers for typography and spacing. Components use the nearest palette. Use a typed driver in [NeuHapticsProvider](../examples/haptics.tsx) and support unavailable hardware. Check reduced motion and system theme changes on the target device.

## Choose the correct catalog

- React Native or Expo TSX uses `@neural-ui/react-native` and MCP library `react-native`.
- Angular Native templates use `@neural-ui/native` and library `native`.
- React DOM imports use `@neural-ui/react` and library `react`.

Use [the component index](components.md) to find imports and examples. MCP tools read the bundled snapshots without running application code. TypeScript, simulator and device checks remain separate.
