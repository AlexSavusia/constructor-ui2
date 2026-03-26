import type {FormElement, FormSchema, FormStep, FormStepMeta} from "../forms/types.ts";
import {createContext, useContext} from "react";
import type {Nullable} from "../utils/types.ts";
import {useStore} from "zustand/react";
import {createStore} from "zustand";
import {buildEditorState} from "./template.ts";
import type {Key} from "../types.ts";
import type {ActionRule} from "../logic/engine/types.ts";
import type {ObjPath} from "../utils/path.ts";

// Context state value for form editor
export type EditorContextValue = {
    // core object that editor will work on
    currentEditingStep?: FormStep
    schema: FormSchema
    currentEditingRule?: {
        path: ObjPath
        ruleSet: ActionRule[]
    }
}

// Set of actions available on form editor context
export type EditorContextActions = {
    // adds step into schema with label = stepLabel
    useAddStep: (stepLabel: string) => void,
    // deletes step by key
    useDeleteStep: (stepKey: Key) => void
    // zustand like step meta update action
    useUpdateStepMeta: (stepMeta: FormStepMeta) => void

    // sets currentEditingStep key = stepKey
    useSetEditingStep: (stepKey: Key) => void
    // sets currentEditingStep = undefined
    useClearEditingStep: () => void

    // adds element into current editing step fields obj
    useAddFormElement: (element: FormElement) => void
    useUpdateFormElement: (element: FormElement) => void
    useDeleteFormElement: (elementKey: Key) => void

    // sets currentEditingRule with value from rulePath (if this value is a rule set)
    useSetEditingRule: (rulePath: ObjPath) => void

    // sets object at currentEditingRule.ruleSet[inRulePath] = updateSlice
    useUpdateEditingRule: (inRulePath: ObjPath, updateSlice: unknown) => void

    // sets object in schema at currentEditingRule.path = ruleSet
    saveEditingRule: () => void,

    saveEditing
}

// Set of selectors available on form editor context
export type EditorContextSelectors = {
    getAllSteps: () => Record<Key, FormStep>
    getAllStepElements: () => Record<Key, FormElement>
    getStepLayout: () => unknown // returns layout data for currentEditingStep (maps step fields layout into array?)
}



// Representation of whole editor context state
export type EditorState = EditorContextValue & EditorContextActions & EditorContextSelectors

export type EditorContextType = Nullable<ReturnType<typeof createEditorContext>>

export const EditorContext = createContext<EditorContextType>(null)


export type CreateEditorContextOptions = {
    // schema to work on. if undefined context will use default one
    initialSchema?: FormSchema
}


export const createEditorContext = (opts: CreateEditorContextOptions)=>
    createStore<EditorState>((set, get) => {
        return buildEditorState(opts)
    });


export function useEditorContext<T>(selector: (state: EditorState) => T) {
    const store = useContext(EditorContext)
    if(!store) throw new Error("useEditorContext must be used as an EditorContext")
    return useStore(selector, store)
}