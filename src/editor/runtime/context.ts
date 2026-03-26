import type {FormSchema, FormStepMeta} from "../forms/types.ts";
import {createContext} from "react";
import type {Nullable} from "../utils/types.ts";
import type {Key} from "../types.ts";

// Context state value for form
type FormContextValue = {
    currentEditingStep?: Key
    schema: FormSchema

}

// Set of actions available on form context
type FormContextActions = {
    // adds step into schema with label = stepLabel
    useAddStep: (stepLabel: string) => void,
    // deletes step by key
    useDeleteStep: (stepKey: Key) => void
    // zustand like step meta update action
    useUpdateStepMeta: (old: FormStepMeta) => Partial<FormStepMeta>

    // sets currentEditingStep key = stepKey
    useSetEditingStep: (stepKey: Key) => void

    // sets currentEditingStep = undefined
    useClearEditingStep: () => void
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