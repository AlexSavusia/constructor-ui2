
// -------------------------------------------------
// Controls
// -------------------------------------------------
import type { FormTheme, StaticOption} from "./index.ts";


export type FormFieldRadioGroupCustomOptions = {
    __typ: "radio_group"
    options: StaticOption[] // options for radio group when not using dictionary
    direction?: "row" | "column" // direction of radio buttons, row for horizontal, column for vertical
    theme?: FormTheme
}

export type FormFieldCheckboxGroupCustomOptions =
    {
    __typ: "checkbox_group"
    options: StaticOption[]
    direction?: "row" | "column"
    theme?: FormTheme
}
