import type {EditorContextActions, EditorContextSelectors, EditorContextValue, EditorState} from "./context.ts";
import type {FormSchema} from "../forms/types.ts";
import type {StoreApi} from "zustand";

type ZustandSetFn = StoreApi<EditorState>['setState']
type ZustandGetFn = StoreApi<EditorState>['getState']

type ContextAction = (set: ZustandSetFn, get: ZustandGetFn) => Partial<EditorState>;

const TEMPLATE_SCHEMA: FormSchema = {}

const ACTIONS: EditorContextActions = {}

const SELECTORS: EditorContextSelectors = {}

const VALUE = (initialSchema?: FormSchema): EditorContextValue =>
    ({
        schema: initialSchema ?? TEMPLATE_SCHEMA,
    })

export const buildEditorState = (initialSchema?: FormSchema): EditorState =>
    ({
        ...VALUE(initialSchema),
        ...ACTIONS,
        ...SELECTORS,
    })