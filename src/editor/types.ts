//Type of any key/id in editor/runtime
import type {ObjPath} from "./utils/path.ts";

export type Key = string;

export type FieldPath = {
    __typ: "field"
    path: ObjPath
}
export type VariablePath = {
    __typ: "variable"
    path: ObjPath
}
export type ConstPath = {
    __typ: "const"
    path: ObjPath
}

export type SchemaPath = FieldPath | ConstPath | VariablePath