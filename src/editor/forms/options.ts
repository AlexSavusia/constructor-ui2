import type {MakeAliasFrom} from "../utils/types.ts";

import type {FormFieldInputCustomOptions, FormFieldTextareaCustomOptions, FormFieldNumberCustomOptions, FormFieldDateCustomOptions, FormFieldSelectCustomOptions, FormFieldDictCustomOptions, FormFieldFileUploadCustomOptions} from "./elements/types/inputs";
import type {FormFieldTitleCustomOptions, FormFieldAgreeCustomOptions, FormFieldDescriptionCustomOptions, FormSectionCardCustomOptions} from "./elements/types/content";
import type {FormButtonCustomOptions, FormTabsCustomOptions, FormTransitionButtonCustomOptions} from "./elements/types/ux";
import type {FormFieldRadioGroupCustomOptions, FormFieldCheckboxGroupCustomOptions} from "./elements/types/controls";
import type {FormTableCustomOptions} from "./elements/types/table";

// custom options for each step field are described here

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!! IMPORTANT !!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// Each custom option type MUST have __typ property with unique string type
// Example
// type MyCustomOptionsForMyCoolField = {
//     __typ: "a_unique_type"
// }

// And Don't forget to add your newly created option type to this alias
export type ElementType = MakeAliasFrom<
    | FormFieldInputCustomOptions
    | FormFieldTextareaCustomOptions
    | FormFieldNumberCustomOptions
    | FormFieldDateCustomOptions
    | FormFieldSelectCustomOptions
    | FormFieldDictCustomOptions
    | FormFieldFileUploadCustomOptions
    | FormFieldTitleCustomOptions
    | FormFieldAgreeCustomOptions
    | FormFieldDescriptionCustomOptions
    | FormFieldRadioGroupCustomOptions
    | FormFieldCheckboxGroupCustomOptions
    | FormTableCustomOptions
    | FormButtonCustomOptions
    | FormTabsCustomOptions
    | FormSectionCardCustomOptions
    | FormTransitionButtonCustomOptions,
    "__typ">

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
