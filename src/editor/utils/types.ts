export type Nullable<T> = T | null

export type MakeAliasFrom<T, K extends keyof T> = T[K]