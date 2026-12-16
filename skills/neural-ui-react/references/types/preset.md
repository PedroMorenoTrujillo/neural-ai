# @neural-ui/react/preset

Published declarations from `dist/preset.d.ts`. Import via the public package path.

```ts
import { presetTokens } from './preset-tokens.js';
export type NeuTokenName = (typeof presetTokens)[number];
export type NeuPresetTokens = Readonly<Partial<Record<NeuTokenName, string | number>>>;
export interface NeuPreset {
    readonly light?: NeuPresetTokens;
    readonly dark?: NeuPresetTokens;
}
export interface NeuPresetDefinition extends NeuPreset {
    readonly name: string;
}
/** Check public tokens at definition time, including presets supplied by JavaScript. */
export declare function defineNeuPreset<const Name extends string>(preset: NeuPreset & {
    readonly name: Name;
}): NeuPreset & {
    readonly name: Name;
};
/** Generate deterministic CSS for a document or an explicitly themed subtree. */
export declare function neuPresetCss(name: string, preset: NeuPreset): string;
/** Render once per named preset. Works in SSR, Server Components and client apps. */
export declare function NeuPresetStyle({ preset, nonce, }: {
    preset: NeuPresetDefinition;
    nonce?: string;
}): import("react").JSX.Element;
```
