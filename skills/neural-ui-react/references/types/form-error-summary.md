# @neural-ui/react/form-error-summary

Published declarations from `dist/form-error-summary.d.ts`. Import via the public package path.

```ts
export declare function FormErrorSummary({ title, errors, onNavigate, }: {
    title: string;
    /** Reveal collapsed fields before focus moves to the invalid control. */
    onNavigate?: (id: string) => void;
    errors: readonly {
        id: string;
        message: string;
    }[];
}): import("react").JSX.Element | null;
```
