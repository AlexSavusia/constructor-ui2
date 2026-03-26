
//basically uid
export type DictIdType = string;


// represents read only dictionary schema
export type DictionarySchema = {
    id: DictIdType
    name: string // human-readable name
    schema: DictionarySchemaItem[] // schema definition
}

export type DictionarySchemaItem =
    | SimpleDictionarySchemaItem
    | ReferenceDictionarySchemaItem

export type DictionaryValueType = "string" | "number" | "boolean" | "date" | "reference"

// describes simple column type (simple means it doesn't need to interact with other dictionaries)
export type SimpleDictionarySchemaItem = {
    __typ: "simple"
    id: DictIdType
    name: string
    valueType: Exclude<DictionaryValueType, "reference">
}

// describes reference to other dictionaries rows (could reference itself too)
export type ReferenceDictionarySchemaItem = {
    __typ: "reference"
    id: DictIdType
    name: string
    valueType: Extract<DictionaryValueType, "reference">
    reference: {
        dictId: DictIdType // referenced dictionary id
        dictRowsIdx: DictIdType[] // if its reference on dict row(s) add rows id(s) here
    }
}

//describes dictionary data row
export type DictionaryRow = {
    id: DictIdType
    order: number // used for sorting and proper rendering
    data: DictionaryRowItem[]
}

//describes dictionary single row element
export type DictionaryRowItem = {
    colId: DictIdType // column id from this dict
    value: unknown // actual value (simple or reference)
}