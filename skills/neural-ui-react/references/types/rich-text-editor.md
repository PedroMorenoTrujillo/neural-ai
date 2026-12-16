# @neural-ui/react/rich-text-editor

Published declarations from `dist/rich-text-editor.d.ts`. Import via the public package path.

```ts
declare const labels: {
    strong: string;
    em: string;
    u: string;
    ul: string;
    ol: string;
    link: string;
    image: string;
    imageUrl: string;
    table: string;
    clear: string;
    variables: string;
    cancel: string;
    url: string;
};
export type RichTextEditorProps = {
    label: string;
    initialText?: string;
    required?: boolean;
    invalid?: boolean;
    variablesLabel?: string;
    variablesAriaLabel?: string;
    maxPastedImageBytes?: number;
    onImageRejected?: (file: File) => void;
    minHeight?: React.CSSProperties['minHeight'];
    hint?: string;
    error?: string;
    preview?: React.ReactNode;
    previewLabel?: string;
    boldLabel?: string;
    italicLabel?: string;
    labels?: Partial<typeof labels>;
    variables?: readonly string[];
    size?: 'sm' | 'md' | 'lg';
    readOnly?: boolean;
    disabled?: boolean;
    placeholder?: string;
    onTextChange?: (text: string) => void;
    onHtmlChange?: (html: string) => void;
};
export declare function RichTextEditor({ required, invalid, variablesLabel, variablesAriaLabel, maxPastedImageBytes, onImageRejected, label, initialText, minHeight, hint, error, preview, previewLabel, boldLabel, italicLabel, labels: custom, variables, readOnly, disabled, size, placeholder, onTextChange, onHtmlChange, }: RichTextEditorProps): import("react").JSX.Element;
export {};
```
