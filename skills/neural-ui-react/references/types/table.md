# @neural-ui/react/table

Published declarations from `dist/table.d.ts`. Import via the public package path.

```ts
import type { ReactNode } from 'react';
export type TableColumn<Row> = {
    id: string;
    header: ReactNode;
    rowHeader?: boolean;
    cell: (row: Row) => ReactNode;
    filterInput?: ReactNode;
    headerActions?: ReactNode;
    editor?: (row: Row) => ReactNode;
    width?: number;
    pinned?: boolean;
    compare?: (left: Row, right: Row) => number;
};
export type TableSort = {
    column: string;
    direction: 'ascending' | 'descending';
};
export type TableKey = string | number;
export type TableSelection<Row> = {
    mode?: 'single' | 'multiple';
    selected?: readonly TableKey[];
    defaultSelected?: readonly TableKey[];
    onChange?: (keys: readonly TableKey[]) => void;
    label: (row: Row) => string;
    selectPageLabel: string;
    selectOnRowClick?: boolean;
    range?: boolean;
    isDisabled?: (row: Row) => boolean;
};
export type TableExpansion<Row> = {
    expanded?: readonly TableKey[];
    defaultExpanded?: readonly TableKey[];
    onChange?: (keys: readonly TableKey[]) => void;
    label: (row: Row) => string;
    render: (row: Row) => ReactNode;
};
export type TableProps<Row> = {
    slots?: {
        caption?: ReactNode;
        summary?: ReactNode;
        footer?: ReactNode;
        empty?: ReactNode;
        error?: ReactNode;
        loading?: ReactNode;
        groupHeader?: (key: string, rows: readonly Row[]) => ReactNode;
        paginator?: (page: number, totalPages: number, go: (page: number) => void) => ReactNode;
    };
    toolbar?: ReactNode;
    searchControl?: ReactNode;
    filterBuilder?: ReactNode;
    hiddenColumns?: readonly string[];
    onShowColumn?: (column: string) => void;
    rowActions?: {
        header: ReactNode;
        render: (row: Row) => ReactNode;
    };
    groupBy?: (row: Row) => string;
    groupFooter?: (key: string, rows: readonly Row[]) => ReactNode;
    virtualRowHeight?: number;
    secondarySort?: readonly TableSort[];
    selection?: TableSelection<Row>;
    expansion?: TableExpansion<Row>;
    filter?: (row: Row) => boolean;
    page?: number;
    defaultPage?: number;
    onPageChange?: (page: number) => void;
    totalRows?: number;
    rows: readonly Row[];
    columns: readonly TableColumn<Row>[];
    getRowId: (row: Row) => string | number;
    caption: string;
    density?: 'normal' | 'compact' | 'relaxed';
    borders?: 'rows' | 'cells' | 'none';
    striped?: boolean;
    stickyHeader?: boolean;
    responsive?: 'contained-scroll' | 'stacked';
    showCaption?: boolean;
    pageSize?: number;
    paginationPosition?: 'top' | 'bottom' | 'both';
    renderPageSize?: () => ReactNode;
    renderPageJump?: (page: number, total: number, go: (page: number) => void) => ReactNode;
    announceChanges?: boolean;
    navigation?: 'native' | 'rows' | 'cells';
    wrapNavigation?: boolean;
    onSortClear?: () => void;
    sort?: TableSort | null;
    defaultSort?: TableSort | null;
    onSortChange?: (sort: TableSort) => void;
    loading?: boolean;
    labels?: {
        hidden?: string;
        show?: (column: string) => string;
        details?: string;
        empty?: string;
        loading?: string;
        previous?: string;
        firstPage?: string;
        lastPage?: string;
        page?: string;
        next?: string;
        pagination?: string;
        range?: (start: number, end: number, total: number) => string;
    };
};
export declare function Table<Row>({ rows, columns: allColumns, toolbar, slots, searchControl, filterBuilder, hiddenColumns, onShowColumn, rowActions, groupBy, groupFooter, virtualRowHeight, secondarySort, getRowId, caption, density, borders, responsive, striped, stickyHeader, showCaption, pageSize, renderPageSize, renderPageJump, paginationPosition, announceChanges, navigation, wrapNavigation, onSortClear, selection, expansion, filter, page, defaultPage, onPageChange, totalRows, sort, defaultSort, onSortChange, loading, labels, }: TableProps<Row>): import("react").JSX.Element;
```
