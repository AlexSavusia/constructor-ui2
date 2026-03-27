import type {ConstPath, Key, SchemaPath} from "../types.ts";
import type {ActionRule, ConstValueRef, VarValueRef} from "../logic/engine/types.ts";
import type {ObjPath} from "../utils/path.ts";
import type {ElementType} from "./options.ts";

//describes form contains all the info needed to edit/render form
//used inside rendered and editor as core object
export type FormSchema = {
    // key of first step to render
    firstStepKey: Key
    // set of steps of form
    steps: Record<Key, FormStep>
    // meta information needed for form
    meta: FormMeta

    variables: Record<Key, FormVariable>
    constants: Record<Key, FormConstant>
}

export type FormVariable = {
    key: Key
    label: string
    valueType: VarValueRef['valueType']
}

export type FormConstant = {
    key: Key
    label: string
    value: ConstValueRef
}

// describes from step. its fields lookups layouts api interactions next step transition rule etc
export type FormStep = {
    // identifier
    key: Key
    // meta information needed for step
    meta: FormStepMeta
    // set of step's fields
    fields: Record<Key, FormElement>
    // set of step's interactions (these interactions only active if step is active
    interactions: Record<Key, FormInteraction>
    // set of step's lookups derived from fields (fetched when step is rendered)
    lookups: Record<Key, FormLookup>
}


export type FormStepMeta = {
    // step display name
    label: string
}


export type FormLookup = {
    //identifier
    key: Key
    // target dictionary id
    dictId: string
    // row used for displaying value
    displayRowId: string
    // if all we should give user all options available from dictionary
    // otherwise display only rows which ids are present here
    selectedRowIds: string[] | "all"
    // if there is a rule for dictionary row id
    // we should use it to decide when row is displayed
    // (not every row has to have this rule)
    rowFilters: Record<string, ActionRule[]>
}


export type FormInteraction = {
    //identifier
    key: Key
    // set of rules used to determine when interaction should be fired
    activationRule: ActionRule[]
    // state field to json request body field
    requestMapping: {
        from: SchemaPath,
        to: ObjPath
    }[]
    // response body field to state
    responseMapping: {
        from: ObjPath,
        to: Exclude<SchemaPath, ConstPath>
    }[]
}

export type FormElement = {
    // identifier
    key: Key
    // set of element's options describing its behavior name and properties
    options: FormElementOptions
    // information about where to render this
    layout: unknown
}
export type FormElementOptions = {
    // human-readable display name
    label: string

    // used to identify custom prop type
    fieldType: ElementType // constant
    // set of options unique for this type of element
    custom: unknown

    // list of available properties for this element
    availableProperties: Set<ElementPropertyType> // constant
    // definition of
    properties: Partial<Record<ElementPropertyType, ElementProperty>>
}

//types of every property available to any element
export type ElementPropertyType =
    | "required" // does user have to fill field before continue to the next step? (for input fields only)
    | "visible" // does user see field ? (if true "required" is ignored) (for buttons and input fields)
    | "disabled" // can user interact with the field? (if true "required" is ignored) (for buttons and input fields)

// describes how to set field property during field rerender
export type ElementProperty = ElementPropertyRule | ElementPropertyFixed

export type ElementPropertyRule = {
    __typ: "rule"
    // set of rules used to decide what to do with property value
    rules: Record<Key, ActionRule[]>
}

export type ElementPropertyFixed = {
    __typ: "val"
    // identifier
    key: ElementPropertyType
    // constant value for property if no rule were set (this will be used by default for each property)
    value: boolean
}


export type FormMeta = {
    //...
} & object // <- remove this