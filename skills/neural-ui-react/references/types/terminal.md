# @neural-ui/react/terminal

Published declarations from `dist/terminal.d.ts`. Import via the public package path.

```ts
export declare function Terminal({ label, inputLabel, onCommand, prompt, welcome, disabled, readOnly, }: {
    label: string;
    inputLabel?: string;
    prompt?: string;
    welcome?: string;
    disabled?: boolean;
    readOnly?: boolean;
    onCommand: (command: string) => string;
}): import("react").JSX.Element;
```
