# @neural-ui/react/uploader

Published declarations from `dist/uploader.d.ts`. Import via the public package path.

```ts
export type UploaderProps = {
    inputId?: string;
    requiredLabel?: string;
    size?: 'sm' | 'md' | 'lg';
    maxFiles?: number;
    allowDuplicates?: boolean;
    readOnly?: boolean;
    required?: boolean;
    invalid?: boolean;
    error?: string;
    clearLabel?: string;
    listLabel?: string;
    retryAriaLabel?: string;
    progressLabel?: string;
    pickerDescription?: string;
    rejectionLabels?: Partial<Record<'duplicate' | 'size' | 'count' | 'type', string>>;
    label: string;
    dropzone?: boolean;
    dropzoneLabel?: string;
    showPickerText?: boolean;
    accept?: string;
    multiple?: boolean;
    maxBytes?: number;
    disabled?: boolean;
    files?: File[];
    defaultFiles?: File[];
    renderPreview?: (file: File) => React.ReactNode;
    onFiles: (files: File[]) => void;
    onReject?: (files: File[]) => void;
    removeLabel?: string;
    chooseLabel?: string;
    description?: string;
    headline?: string;
    hint?: string;
    failedFiles?: readonly File[];
    onRetry?: (file: File) => void;
    retryLabel?: string;
    summary?: (files: readonly File[]) => string;
    rejectedLabel?: string;
    progress?: number;
};
export declare function acceptsFile(file: Pick<File, 'name' | 'type' | 'size'>, accept?: string, maxBytes?: number): boolean;
export declare function Uploader({ label, requiredLabel, inputId, size, maxFiles, allowDuplicates, readOnly, required, invalid, error, clearLabel, listLabel, retryAriaLabel, progressLabel, pickerDescription, rejectionLabels, dropzone, dropzoneLabel, showPickerText, accept, multiple, disabled: inactive, maxBytes, files: controlled, defaultFiles, renderPreview, onFiles, onReject, removeLabel, chooseLabel, headline, hint, summary, failedFiles, onRetry, retryLabel, description, rejectedLabel, progress, }: UploaderProps): import("react").JSX.Element;
```
