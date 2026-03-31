export type UUID = string;

export type DictionaryValueType =
    | "string"
    | "number"
    | "boolean"
    | "date"
    | "datetime"
    | string;

export type DictionaryReferenceType = {
    dictId: UUID;
    values: UUID[];
};

export type DictionarySchemaSimpleField = {
    __typ: "simple";
    id: UUID;
    name: string;
    valueType: DictionaryValueType;
};

export type DictionarySchemaReferenceField = {
    __typ: "reference";
    id: UUID;
    name: string;
    valueType: DictionaryValueType;
    referenceType: DictionaryReferenceType;
};

export type DictionarySchemaField =
    | DictionarySchemaSimpleField
    | DictionarySchemaReferenceField;

export type DictionaryItem = {
    id: UUID;
    name: string;
    schema: DictionarySchemaField[];
    groupId: UUID | null;
};

export type PaginatedResponse<T> = {
    total: number;
    page: number;
    size: number;
    data: T[];
};

export type DictionaryListResponse = PaginatedResponse<DictionaryItem>;

export type DictionaryGroupItem = {
    id: UUID;
    name: string;
};

export type DictionaryGroupListResponse = PaginatedResponse<DictionaryGroupItem>;

export type GetDictionaryListParams = {
    page?: number;
    size?: number;
    search?: string;
    groupId?: UUID;
};

export type CreateDictionaryPayload = {
    name: string;
    schema: DictionarySchemaField[];
    groupId?: UUID | null;
};

export type UpdateDictionaryPayload = {
    id: UUID;
    name?: string;
    schema?: DictionarySchemaField[];
    groupId?: UUID | null;
};

export type DeleteDictionaryPayload = {
    id: UUID;
};

export type CreateDictionaryGroupPayload = {
    name: string;
};

export type UpdateDictionaryGroupPayload = {
    id: UUID;
    name?: string;
};

export type DeleteDictionaryGroupPayload = {
    id: UUID;
};

export function isReferenceField(
    field: DictionarySchemaField,
): field is DictionarySchemaReferenceField {
    return field.__typ === "reference";
}

export function isSimpleField(
    field: DictionarySchemaField,
): field is DictionarySchemaSimpleField {
    return field.__typ === "simple";
}