# @neural-ui/react/code-block

Published declarations from `dist/code-block.d.ts`. Import via the public package path.

```ts
export type CodeBlockProps = {
    code: string;
    language: string;
    copyLabel?: string;
    lang?: string;
    copyAriaLabel?: string;
    copiedAriaLabel?: string;
    copiedLabel?: string;
    errorLabel?: string;
    wrap?: boolean;
    density?: 'compact' | 'normal' | 'relaxed' | 'comfortable';
    copyable?: boolean;
};
export declare function CodeBlock({ code, language, lang, copyAriaLabel, copiedAriaLabel, copyLabel, copiedLabel, errorLabel, wrap, density, copyable, }: CodeBlockProps): import("react").JSX.Element;
```
