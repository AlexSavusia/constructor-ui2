import type {FormSchema, FormStepMeta} from "../forms/types.ts";
import {createContext} from "react";
import type {Nullable} from "../utils/types.ts";
import type {Key} from "../types.ts";

// Context state value for form
type FormContextValue = {
    schema: FormSchema

}

// Set of actions available on form context
type FormContextActions = {

}

// Set of selectors available on form context
type FormContextSelectors = {}

// Representation of whole form context state
export type FormState = FormContextValue & FormContextActions & FormContextSelectors

export const FOrmContext = createContext<Nullable<ReturnType<typeof createFormContext>>>(null)

// set of flags that will be used as kill-switch of certain features
type FormFeatures = {
    validation: boolean
}


export type CreateFormContextOptions = {
    // schema to render.
    schema: FormSchema

    // what features should be disabled
    disableFeatures?: Partial<FormFeatures>

}

function createFormContext(opts: CreateFormContextOptions) {

}