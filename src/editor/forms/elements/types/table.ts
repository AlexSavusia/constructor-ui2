
// -------------------------------------------------
// Table
// -------------------------------------------------

import type {FormTheme, TableColumn} from "./index.ts";

// table for array of fields and options.
export type FormTableCustomOptions = {
    __typ: "table"
    columns: TableColumn[]
    emptyText?: string // text to display when table has no data
    pageSize?: number // number of rows to display per page
    pageSizeOptions?: number[] // options for number of rows per page
    selectable?: boolean
    theme?: FormTheme
};
