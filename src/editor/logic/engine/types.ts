import type {ConstPath, Key, SchemaPath} from "../../types.ts";
import type {ObjPath} from "../../utils/path.ts";

// All supported modes of the rule editor
export type EditorScope =
    //10.2 property
    // Назначение: управление свойствами поля.
    // •	Типичные свойства: visible, required, disabled.
    // •	Разрешено читать: field, var, const.
    // •	Разрешённые действия: setProperty, clearProperty (если принято поддерживать сброс к дефолту).
    // •	Запрещено: менять значение field.value, менять var, переходить между шагами, изменять const.
    | "FIELD_PROPERTY"

    //10.3 validation
    // Назначение: управление ошибками поля.
    // •	Валидации хранятся как массив выражений, привязанных к полю или контексту формы.
    // •	Каждая валидация имеет собственный id и message.
    // •	Если условие истинно, ошибка добавляется в field.<name>.errors по ключу validationId.
    // •	Если условие ложно, ошибка удаляется по ключу validationId.
    // •	Разрешённые действия: setError, clearError, clearAllErrors.
    | "FIELD_VALIDATION"

    //10.5 options
    // Назначение: управление списком options и их свойствами для select-подобных полей.
    // •	Разрешены действия: setOptions, clearOptions, setOptionProperty, enableOption, disableOption, showOption, hideOption.
    // •	Используется для select, multiselect, radio и других полей со списком вариантов.
    | "SELECTOR_OPTIONS"

    //10.6 navigation
    // Назначение: переходы между шагами и завершение формы.
    // •	Разрешённые действия: goToStep, goNext, goPrev, endForm.
    // •	Такие выражения обычно не запускаются реактивно на каждый ввод, а выполняются по событию пользователя, например при нажатии кнопки «Далее».
    // •	Запрещено: менять значения полей или const в рамках навигационного выражения.
    | "STEP_TRANSITION"

    //10.7 output
    // Назначение: вычисление значения для отображения без мутаций состояния.
    // •	Используется для форматируемых output-полей.
    // •	Разрешено только чтение field, var, const.
    // •	Запрещены любые действия записи.
    // •	Результатом может быть строка, число, массив или объект для отображения.
    | "VALUE_OUTPUT"

    //10.8 api
    // Назначение: декларативное описание реактивных API-эффектов.
    // •	Содержит условие запуска запроса.
    // •	Содержит request mapping: откуда брать данные формы для тела запроса.
    // •	Содержит response mapping: куда записывать данные из ответа.
    // •	Сам HTTP-вызов выполняется не expression engine, а отдельным effect engine, но использует те же ссылки и правила.
    | "API";


// All supported logic expressions
export type BooleanExpression =
    | EqBooleanExpression
    | NeqBooleanExpression
    | GtBooleanExpression
    | GteBooleanExpression
    | LtBooleanExpression
    | LteBooleanExpression
    | IsEmptyBooleanExpression
    | IsNotEmptyBooleanExpression
    | ExistsBooleanExpression
    | NotExistsBooleanExpression
    | IncludesBooleanExpression
    | GroupBooleanExpression

export type GroupBooleanExpression = AndBooleanExpression | OrBooleanExpression


//any logic that exists on constructor is described by this
export type ActionRule = {
    key: Key // identifier
    label: string // human-readable name
    expression: BooleanExpression, // IF part
    actions: ActionExpression[] // THEN part
    elseActions: ActionExpression[] // ELSE part
}

export type AndBooleanExpression = {
    __typ: "and"
    items: BooleanExpression[]
}

export type OrBooleanExpression = {
    __typ: "or"
    items: BooleanExpression[]
}

type LeftRightBooleanExpression<__Typ> = {
    __typ: __Typ
    left: Ref
    right: Ref
}


export type EqBooleanExpression = LeftRightBooleanExpression<"eq">
export type NeqBooleanExpression = LeftRightBooleanExpression<"neq">
export type GtBooleanExpression = LeftRightBooleanExpression<"gt">
export type GteBooleanExpression = LeftRightBooleanExpression<"gte">
export type LtBooleanExpression = LeftRightBooleanExpression<"lt">
export type LteBooleanExpression = LeftRightBooleanExpression<"lte">


export type IsEmptyBooleanExpression = {
    __typ: "isEmpty"
    item: Ref
}

export type IsNotEmptyBooleanExpression = {
    __typ: "isNotEmpty"
    item: Ref
}

// check if ValueRef exists or not
export type ExistsBooleanExpression = {
    __typ: "exists"
    item: Ref
}

export type NotExistsBooleanExpression = {
    __typ: "notExists"
    item: Ref
}


// array expressions
export type IncludesBooleanExpression = {
    __typ: "includes",
    array: Ref,
    target: Ref,
}

export type ValueRefValueType = "string" | "number" | "boolean" | "array" | "object"


// Expression language definition

export type Ref = ValueRef | ExpressionRef

// describes operators that used to construct simple math expressions
export type ExpressionRef =
    | AddExpressionRef
    | SubExpressionRef
    | MulExpressionRef
    | DivExpressionRef

export type AddExpressionRef = {
    __typ: "add"
    left: Ref
    right: Ref
}

export type SubExpressionRef = {
    __typ: "sub"
    left: Ref
    right: Ref
}

export type MulExpressionRef = {
    __typ: "mul"
    left: Ref
    right: Ref
}

export type DivExpressionRef = {
    __typ: "div"
    left: Ref
    right: Ref
}

// describes single reference.
// reference could be a const value or real reference to anything that exists on schema
export type ValueRef = ConstValueRef | VarValueRef

// it's not form constant. its constant that comes from expression string
export type ConstValueRef = {
    __typ: "const"
    value: unknown
    // array object are excluded because we don't support defining whole arrays in expression
    valueType: Exclude<ValueRefValueType, "array" | "object"> // this MUST be determined at rule compilation
}

export type SchemaVarType = "const" | "variable" | "field"

// reference to any value that is defined in schema (fields vars constants)
export type VarValueRef = SimpleVarValueRef | CompositeVarValueRef

// represents simple value references
export type SimpleVarValueRef = {
    __typ: "simpleVar"
    // path in schema
    path: SchemaPath
    //variable type from form schema vars
    varType: SchemaVarType
    // exact value type
    valueType: Exclude<ValueRefValueType, "array" | "object">
}


//used for dictionaries selector options or composite form elements (like tables and so on)
// in expression builder this adds length property allows indexed search and so on
export type CompositeVarValueRef = {
    __typ: "compositeVar"
    // path in schema
    path: SchemaPath
    //variable type from form schema vars
    varType: SchemaVarType
    // exact value type
    valueType: Extract<ValueRefValueType, "array" | "object">
}

// All supported actions (could be extended outside?)
export type ActionExpression =
    | SetValueActionExpression
    | ClearValueActionExpression
    | PushItemActionExpression
    | InsertItemActionExpression
    | SetItemActionExpression
    | RemoveItemActionExpression
    | MoveItemActionExpression
    | AppendItemsActionExpression
    | ClearArrayActionExpression
    | SetKeyActionExpression
    | MergeObjectActionExpression
    | deleteKeyActionExpression
    | ClearObjectActionExpression
    | SetErrorActionExpression
    | SetPropertyValueActionExpression
    | SetOptionVisibilityActionExpression

//Полностью записывает новое значение по target-пути.
export type SetValueActionExpression = {
    __typ: "setValue",
    target: Exclude<SchemaPath, ConstPath>
    value: ValueRef
}

//Сбрасывает значение. Конкретное значение сброса определяется типом: например пустая строка, null, пустой массив или пустой объект.
export type ClearValueActionExpression = {
    __typ: "clearValue"
    target: Exclude<SchemaPath, ConstPath>
}

//Arrays actions

//Добавляет элемент в конец массива.
export type PushItemActionExpression = {
    __typ: "pushItem"
    target: Exclude<SchemaPath, ConstPath>
    value: ValueRef
}

//Вставляет элемент в массив по заданному индексу.
export type InsertItemActionExpression = {
    __typ: "insertItem"
    target: Exclude<SchemaPath, ConstPath>
    value: ValueRef
    index: number
}

//Заменяет элемент массива по индексу.
export type SetItemActionExpression = {
    __typ: "setItem"
    target: Exclude<SchemaPath, ConstPath>
    value: ValueRef
    index: number
}

//Удаляет элемент массива по индексу.
export type RemoveItemActionExpression = {
    __typ: "removeItem"
    target: Exclude<SchemaPath, ConstPath>
    index: number
}

//Перемещает элемент массива из одной позиции в другую.
export type MoveItemActionExpression = {
    __typ: "moveItem"
    target: Exclude<SchemaPath, ConstPath>
    oldIndex: number
    newIndex: number
}

//Добавляет в массив сразу несколько элементов.
export type AppendItemsActionExpression = {
    __typ: "appendItems"
    target: Exclude<SchemaPath, ConstPath>
    source: SchemaPath // array to take values from
    sourceStartIndex?: number // for slicing
    sourceEndIndex?: number // for slicing
}

//Полностью очищает массив.
export type ClearArrayActionExpression = {
    __typ: "clearArray"
    target: Exclude<SchemaPath, ConstPath>
}

/// Objects actions

//Устанавливает значение по ключу объекта.
export type SetKeyActionExpression = {
    __typ: "setKey"
    target: Exclude<SchemaPath, ConstPath>
    value: ValueRef
}

//Объединяет текущий объект с другим объектом.
export type MergeObjectActionExpression = {
    __typ: "mergeObject"
    target: Exclude<SchemaPath, ConstPath>
    source: SchemaPath
}

//Удаляет ключ из объекта.
export type deleteKeyActionExpression = {
    __typ: "deleteKey"
    target: Exclude<SchemaPath, ConstPath>
    key: ObjPath
}

//Полностью очищает объект.
export type ClearObjectActionExpression = {
    __typ: "clearObject"
    target: Exclude<SchemaPath, ConstPath>
}

//Validation scope specific actions
// Error removal will be done automatically if no validation returned true

//Записывает ошибку в объект errors поля по заданному ключу.
export type SetErrorActionExpression = {
    __typ: "setError"
    value: ConstValueRef // maybe allow any ref??
}

//Property scope specific actions
export type SetPropertyValueActionExpression = {
    __typ: "setPropertyValue"
    value: boolean
}

//selector specific actions
export type SetOptionVisibilityActionExpression = {
    __typ: "setOptionVisibility"
    value: boolean
}