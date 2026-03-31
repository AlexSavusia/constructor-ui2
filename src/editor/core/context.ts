import type {
    FormConstant,
    FormElement,
    FormElementOptions,
    FormSchema,
    FormStep,
    FormStepMeta,
    FormVariable
} from "../forms/types.ts";
import {createContext, useContext} from "react";
import type {Nullable} from "../utils/types.ts";
import {useStore} from "zustand/react";
import {createStore} from "zustand";
import {TEMPLATE_SCHEMA} from "./template.ts";
import type {Key} from "../types.ts";
import type {ActionRule} from "../logic/engine/types.ts";
import {findByPath, type ObjPath, setByPath} from "../utils/path.ts";

// Context state value for form editor
export type EditorContextValue = {
    // core object that editor will work on
    schema: FormSchema
    // tracks currently editing step
    currentEditingStep?: FormStep
    // tracks currently editing rule
    currentEditingRule?: {
        path: ObjPath
        ruleSet: ActionRule[]
    }
    // tracks currently editing field settings (available only with currentEditingStep set)
    currentEditingFieldSettings?: {
        elementKey: Key
        options: FormElementOptions
    }
}


// Set of actions available on form editor context
export type EditorContextActionsDefinitions = {
    // adds step into schema with label = stepLabel
    useAddStep: (stepLabel: string, stepKey: Key) => void,
    // deletes step by key
    useDeleteStep: (stepKey: Key) => void

    // sets currentEditingStep key = stepKey
    useSetEditingStep: (stepKey: Key) => void
    // sets currentEditingStep = undefined
    useClearEditingStep: () => void
    // persists currentEditingStep data into corresponding step and sets currentEditingStep = undefined
    usePersistEditingStep: () => void
    // zustand like step meta update action
    useUpdateStepMeta: (stepMeta: Partial<FormStepMeta>) => void

    // adds element into current editing step fields obj
    useAddFormElement: (element: FormElement) => void
    useDeleteFormElement: (elementKey: Key) => void

    // sets currentEditingRule with value from rulePath (if this value is a rule otherwise error)
    useSetEditingRule: (rulePath: ObjPath) => void
    // sets object at currentEditingRule.ruleSet[inRulePath] = updateSlice
    useUpdateEditingRule: (inRulePath: ObjPath, updateSlice: unknown) => void
    // sets object in schema at currentEditingRule.path = ruleSet
    usePersistEditingRule: () => void,
    // sets currentEditingRule = undefined
    useClearEditingRule: () => void,

    // sets currentEditingFieldSettings with field settings
    useSetEditingFieldSettings: (fieldKey: Key) => void
    // updates currentEditingFieldSettings value object
    useUpdateEditingFieldSettings: (options: Partial<FormElementOptions>) => void
    // persists currentEditingFieldSettings data into corresponding field and sets currentEditingFieldSettings = undefined
    usePersistEditingFieldSettings: () => void
    // sets currentEditingFieldSettings = undefined
    useClearEditingFieldSettings: () => void

    useAddFormVariable: (variable: FormVariable) => void
    useDeleteFormVariable: (variableKey: Key) => void
    useUpdateFormVariable: (variableKey: Key, variable: Partial<Omit<FormVariable, "key">>) => void
    useAddFormConst: (constVar: FormConstant) => void
    useDeleteFormConst: (constKey: Key) => void
    useUpdateFormConst: (constKey: Key, constVar: Partial<Omit<FormConstant, "key">>) => void

}

// Set of selectors available on form editor context
export type EditorContextSelectors = {
    //TODO add getCurrentEditing Smth
} & object // TODO remove

// Representation of whole editor context state
export type EditorState = EditorContextValue & EditorContextActionsDefinitions & EditorContextSelectors

export type EditorContextType = Nullable<ReturnType<typeof createEditorContext>>

export const EditorContext = createContext<EditorContextType>(null)


export type CreateEditorContextOptions = {
    // schema to work on. if undefined context will use default one
    initialSchema?: FormSchema
}


export const createEditorContext = (opts: CreateEditorContextOptions)=>
    createStore<EditorState>((set) => ({
        schema: opts.initialSchema ?? TEMPLATE_SCHEMA,

        useAddStep: (stepLabel, stepKey) => set(state => {
            return {
                schema: {
                    ...state.schema,
                    steps: {
                        ...state.schema.steps,
                        [stepKey]: {
                            key: stepKey,
                            meta: {
                                label: stepLabel
                            },
                            fields: {},
                            interactions: {},
                            lookups: {}
                        }
                    }
                }
            }
        }),

        useDeleteStep: (stepKey) => set(state => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[stepKey]: _, ...left} = state.schema.steps
            return {
                schema: {
                    ...state.schema,
                    steps: left
                }
            }
        }),

        useUpdateStepMeta: (stepMeta) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useUpdateStepMeta requires currentEditingStep")
            }
            return {
                currentEditingStep: {
                    ...state.currentEditingStep,
                    meta: {
                        ...state.currentEditingStep.meta,
                        ...stepMeta
                    }
                }
            }
        }),

        useSetEditingStep: (stepKey) => set(state => ({
            currentEditingStep: structuredClone(state.schema.steps[stepKey]),
        })),

        useClearEditingStep: () => set(() => ({currentEditingStep: undefined})),

        usePersistEditingStep: () => set(state => ({
            schema: {
                ...state.schema,
                steps: {
                    ...state.schema.steps,
                    [state.currentEditingStep!.key!]: structuredClone(state.currentEditingStep!)!,
                }
            },
            currentEditingStep: undefined
        })),

        useAddFormElement: (element) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useAddFormElement requires currentEditingStep")
            }
            return {
                currentEditingStep: {
                    ...state.currentEditingStep,
                    fields: {
                        ...state.currentEditingStep.fields,
                        element
                    }
                }
            }
        }),

        useDeleteFormElement: (elementKey) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useDeleteFormElement requires currentEditingStep")
            }

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[elementKey]: _, ...left} = state.currentEditingStep.fields
            return {
                currentEditingStep: {
                    ...state.currentEditingStep,
                    fields: left
                }
            }
        }),
        //root at currentEditingStep
        useSetEditingRule: (rulePath) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useSetEditingRule requires currentEditingStep")
            }
            const ruleSet = findByPath<ActionRule[]>(state.currentEditingStep, rulePath)
            if(!ruleSet || !Array.isArray(ruleSet)) {
                throw new Error(`useSetEditingRule: invalid rule type at path ${rulePath.join(".")}`)
            }
            return {
                currentEditingRule: {
                    path: rulePath,
                    ruleSet: structuredClone(ruleSet),
                }
            }
        }),
        // root at currentEditingRule.ruleSet
        useUpdateEditingRule: (rulePath, updateSlice) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useUpdateEditingRule requires currentEditingStep")
            }
            if(!state.currentEditingRule) {
                throw new Error("useUpdateEditingRule requires currentEditingRule")
            }
            return {
                currentEditingRule: {
                    ...state.currentEditingRule,
                    ruleSet: setByPath(state.currentEditingRule.ruleSet, rulePath, updateSlice)
                }
            }
        }),

        usePersistEditingRule: () => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useUpdateEditingRule requires currentEditingStep")
            }
            if(!state.currentEditingRule) {
                throw new Error("usePersistEditingRule requires currentEditingRule")
            }
            return {
                currentEditingStep: setByPath<FormStep, ActionRule[]>(state.currentEditingStep, state.currentEditingRule.path, structuredClone(state.currentEditingRule.ruleSet)),
                currentEditingRule: undefined
            }
        }),

        useSetEditingFieldSettings: (fieldKey: Key) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useSetEditingFieldSettings requires currentEditingStep")
            }
            if(!Object.keys(state.currentEditingStep.fields).includes(fieldKey)) {
                throw new Error(`useSetEditingFieldSettings field ${fieldKey} doesn't exist`)
            }
            const options = structuredClone(state.currentEditingStep.fields[fieldKey].options)
            return {
                currentEditingFieldSettings: {
                    elementKey: fieldKey,
                    options
                }
            }
        }),

        useUpdateEditingFieldSettings: (options) => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("useUpdateEditingFieldSettings requires currentEditingStep")
            }
            if(!state.currentEditingFieldSettings) {
                throw new Error("useUpdateEditingFieldSettings requires currentEditingFieldSettings")
            }
            return {
                currentEditingFieldSettings: {
                    ...state.currentEditingFieldSettings,
                    options: {
                        ...state.currentEditingFieldSettings.options,
                        ...options,
                    },
                }
            }
        }),

        usePersistEditingFieldSettings: () => set(state => {
            if(!state.currentEditingStep) {
                throw new Error("usePersistEditingFieldSettings requires currentEditingStep")
            }
            if(!state.currentEditingFieldSettings) {
                throw new Error("usePersistEditingFieldSettings requires currentEditingFieldSettings")
            }
            return {
                currentEditingStep: {
                    ...state.currentEditingStep,
                    fields: {
                        ...state.currentEditingStep.fields,
                        [state.currentEditingFieldSettings.elementKey]: {
                            ...state.currentEditingStep.fields[state.currentEditingFieldSettings.elementKey],
                            options: structuredClone(state.currentEditingFieldSettings.options)
                        }
                    }
                },
                currentEditingFieldSettings: undefined
            }
        }),

        useClearEditingFieldSettings: () => set(() => ({currentEditingFieldSettings: undefined})),

        useClearEditingRule: () => set(()=>({currentEditingRule: undefined})),

        useAddFormVariable: (variable) => set(state => ({
            schema: {
                ...state.schema,
                variables: {
                    ...state.schema.variables,
                    [variable.key]: variable
                }
            }
        })),

        useDeleteFormVariable: (variableKey) => set(state => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[variableKey]: _, ...left} = state.schema.variables;
            return {
                schema: {
                    ...state.schema,
                    variables: left
                }
            }
        }),

        useUpdateFormVariable: (variableKey, variable) => set(state => ({
            schema: {
                ...state.schema,
                variables: {
                    ...state.schema.variables,
                    [variableKey]: {
                        ...state.schema.variables[variableKey],
                        ...variable
                    }
                }
            }
        })),

        useAddFormConst: (constVar) => set(state => ({
            schema: {
                ...state.schema,
                constants: {
                    ...state.schema.constants,
                    [constVar.key]: constVar
                }
            }
        })),
        useUpdateFormConst: (constKey, constVar) => set(state => ({
            schema: {
                ...state.schema,
                constants: {
                    ...state.schema.constants,
                    [constKey]: {
                        ...state.schema.constants[constKey],
                        ...constVar!
                    }
                }
            }
        })),

        useDeleteFormConst: (constKey) => set(state => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[constKey]: _, ...left} = state.schema.constants;
            return {
                schema: {
                    ...state.schema,
                    constants: left
                }
            }
        })
    }));


export function useEditorContext<T>(selector: (state: EditorState) => T) {
    const store = useContext(EditorContext)
    if(!store) throw new Error("useEditorContext must be used as an EditorContext")
    return useStore(store, selector)
}