# @neural-ui/react/file-manager

Published declarations from `dist/file-manager.d.ts`. Import via the public package path.

```ts
export type FileEntry = {
    id: string;
    name: string;
    children?: readonly FileEntry[];
    file?: File;
};
export type FileRequest = {
    folderId: string | null;
} & ({
    type: 'create';
    name: string;
} | {
    type: 'upload';
    files: File[];
} | {
    type: 'rename';
    id: string;
    name: string;
} | {
    type: 'remove';
    id: string;
});
export type FileManagerProps = {
    files: readonly FileEntry[];
    back?: string;
    onOpen: (file: FileEntry) => void;
    readOnly?: boolean;
    rootLabel?: string;
    folderId?: string | null;
    onFolderChange?: (id: string | null) => void;
    onRequest?: (request: FileRequest) => void;
    locale?: 'es' | 'en';
};
export declare function FileManager({ files, back, onOpen, locale: localeProp, rootLabel, folderId, onFolderChange, onRequest, readOnly, }: FileManagerProps): import("react").JSX.Element;
```
