import type {MakeAliasFrom} from "../utils/types.ts";
import type {ActionRule} from "../logic/engine/types.ts";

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
    | FormTransitionButtonCustomOptions
    /*<YOUR NEW TYPE HERE>*/,
    "__typ">

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

export type FormFieldInputCustomOptions = {
    __typ: "input"
    placeholder?: string,
    mode: "email" | "numeric" | "text"
    mask?: string
}

export type FormTransitionButtonCustomOptions = {
    __typ: "transition_button"
    transitionRules: ActionRule[]
}
