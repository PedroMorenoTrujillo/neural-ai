# @neural-ui/react/url-state

Published declarations from `dist/url-state.d.ts`. Import via the public package path.

```ts
type Params = Readonly<Record<string, string | null>>;
declare function setParam(key: string, value: string | null, replace?: boolean): void;
declare function patchParams(changes: Params, replace?: boolean): void;
declare function clearParams(replace?: boolean): void;
/** Subscribe to browser history. Supply the request search string when rendering on the server. */
export declare function useUrlState(initialSearch?: string): {
    params: Readonly<{
        [k: string]: string;
    }>;
    getParam: (key: string) => string | null;
    setParam: typeof setParam;
    patchParams: typeof patchParams;
    clearParams: typeof clearParams;
};
export {};
```
