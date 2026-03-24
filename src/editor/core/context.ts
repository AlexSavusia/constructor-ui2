import type {FormSchema} from "../forms/types.ts";
import {createContext, useContext} from "react";
import type {Nullable} from "../utils/types.ts";
import {useStore} from "zustand/react";
import {createStore} from "zustand";
import {buildEditorState} from "./template.ts";

// Context state value for form editor
export type EditorContextValue = {
    // core object that editor will work on
    schema: FormSchema

}

// Set of actions available on form editor context
export type EditorContextActions = {}

// Set of selectors available on form editor context
export type EditorContextSelectors = {}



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