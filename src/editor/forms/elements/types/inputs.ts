
// -------------------------------------------------
// Inputs
// -------------------------------------------------


//  input field options. type of input is defined by mode property.
import type {DictIdType} from "../../../dictionary.ts";
import type { FormTheme, StaticOption, FileAccept} from "./index.ts";
import type {Key} from "../../../types.ts";


// input field options. type of input is defined by mode property.
export type FormFieldInputCustomOptions = {
    __typ: "input"
    placeholder?: string
    mode: "email" | "numeric" | "text"
    maxLength?: number
    theme?: FormTheme // theme for input field, can be used to apply different styles based on theme. for example, you can have different border color for error state by setting theme to "danger"
};

// textarea field options.
export type FormFieldTextareaCustomOptions = {
    __typ: "textarea"
    placeholder?: string
    rows?: number
    maxLength?: number
    theme?: FormTheme  // theme for textarea field, can be used to apply different styles based on theme. for example, you can have different border color for error state by setting theme to "danger"
};

// number field options.
export type FormFieldNumberCustomOptions = {
    __typ: "number"
    placeholder?: string
    min?: number
    max?: number
    step?: number
    theme?: FormTheme // theme for number field, can be used to apply different styles based on theme. for example, you can have different border color for error state by setting theme to "danger"
};

// date field options.
export type FormFieldDateCustomOptions = {
    __typ: "date"
    placeholder?: string
    minDate?: string
    maxDate?: string
    format?: string
    theme?: FormTheme // theme for date field, can be used to apply different styles based on theme. for example, you can have different border color for error state by setting theme to "danger"
};

// select field options.
export type FormFieldSelectCustomOptions = {
    __typ: "select"
    placeholder?: string
    options?: StaticOption[]
    multiple?: boolean
    clearable?: boolean
    searchable?: boolean
    theme?: FormTheme
};

// dictionary select field options.
export type FormFieldDictCustomOptions = {
    __typ: "dict"
    placeholder?: string
    dict: DictIdType // id of dictionary to get options from
    options:  Key // how to read label and value from dictionary item
    multiple?: boolean
    clearable?: boolean
    searchable?: boolean
    theme?: FormTheme
};

export type FormFieldFileUploadCustomOptions = {
    __typ: "file_upload"
    placeholder?: string
    multiFile?: boolean
    accept?: FileAccept[] // accepted file types, for example ["image/*", "application/pdf"]
    maxFileSizeMb?: number
    maxFiles?: number
    theme?: FormTheme
};
