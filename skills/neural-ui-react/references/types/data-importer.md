# @neural-ui/react/data-importer

Published declarations from `dist/data-importer.d.ts`. Import via the public package path.

```ts
export declare function parseCsv(text: string, delimiter?: ',' | ';' | '\t'): string[][];
export declare function readImportFile(file: File): Promise<string[][]>;
export type ImportColumn = {
    key: string;
    label: string;
    required?: boolean;
    validate?: (value: string) => string | null;
};
type ImportProps = {
    label: string;
    initialText?: string;
    submit?: string;
    error?: string;
    disabled?: boolean;
    locale?: 'es' | 'en';
    editable?: boolean;
};
export type DataImporterProps = ImportProps & ({
    columns?: undefined;
    onImport: (rows: string[][]) => void;
} | {
    columns: readonly ImportColumn[];
    onImport: (rows: Record<string, string>[]) => void;
});
export declare function DataImporter(props: DataImporterProps): import("react").JSX.Element;
export {};
```
