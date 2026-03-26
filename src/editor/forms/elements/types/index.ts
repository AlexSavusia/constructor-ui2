import type { Key } from '../../../types.ts'
import type {ActionRule} from "../../../logic/engine/types.ts";

export type FormTheme =
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "ghost"
    | "outline";


// variant of select options. can be used for static options or options from dictionary
export type StaticOption = {
    label: string
    value: string
    disabled?: ActionRule[]// whether option is disabled
};

// supported file types for file upload field
export type FileAccept =
    | "image/*"
    | "application/pdf"
    | "text/csv"
    | "application/msword"
    | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    | "application/vnd.ms-excel"
    | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    | string;




// table column definition
export type TableColumn = {
    key: Key // key to read value from row data
    title: string
    width?: number | string
    align?: "left" | "center" | "right"
};


// tabs option definition
export type TabOption = {
    label: string
    value: string
};
