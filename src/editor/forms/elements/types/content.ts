
// -------------------------------------------------
// Section / content fields
// -------------------------------------------------

import type {FormTheme} from "./index.ts";

export type FormFieldTitleCustomOptions = {
    __typ: "title"
    text: string
    level?: 1 | 2 | 3 | 4 | 5 | 6 // title level, for example 1 for h1, 2 for h2 etc.
    theme?: FormTheme
};

// text block for description or any other non-interactive text. it can be used to display any text in form, for example to provide additional information about a field or to display terms and conditions that user needs to agree with before submitting form.
export type FormFieldDescriptionCustomOptions = {
    __typ: "description"
    text: string
    theme?: FormTheme
};

// block that can be used to group related fields together. it can have a title and description, and can be collapsible to save space on the form. for example, you can use section card to group all fields related to user's personal information together and make it collapsible to save space on the form.
export type FormSectionCardCustomOptions = {
    __typ: "section_card"
    text?: string
    collapsible?: boolean // whether section can be collapsed
    defaultOpen?: boolean // whether section is open by default. works only if collapsible is true
    theme?: FormTheme
};
