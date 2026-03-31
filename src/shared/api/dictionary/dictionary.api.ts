import { request } from "./http";
import type {
    CreateDictionaryGroupPayload,
    CreateDictionaryPayload,
    DeleteDictionaryGroupPayload,
    DeleteDictionaryPayload,
    DictionaryGroupListResponse,
    DictionaryListResponse,
    UpdateDictionaryGroupPayload,
    UpdateDictionaryPayload,
    UUID,
} from "./dictionary.types";

function buildQuery(params?: Record<string, string | number | undefined | null>) {
    const searchParams = new URLSearchParams();

    if (!params) {
        return "";
    }

    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
            return;
        }

        searchParams.set(key, String(value));
    });

    const queryString = searchParams.toString();

    return queryString ? `?${queryString}` : "";
}

export type GetDictionariesParams = {
    page?: number;
    pageSize?: number;
    id?: UUID;
};

export type GetDictionaryGroupsParams = {
    page?: number;
    pageSize?: number;
    id?: UUID;
};

/* =========================
   DICTIONARY SCHEMA
========================= */

export function getDictionaries(params: GetDictionariesParams) {
    return request<DictionaryListResponse>(
        `/api/admin/dictionary/schema${buildQuery({
            page: params.page,
            pageSize: params.pageSize,
            id: params.id,
        })}`,
        {
            method: "GET",
        },
    );
}

export function createDictionary(payload: CreateDictionaryPayload) {
    return request<unknown>("/api/admin/dictionary/schema", {
        method: "PUT",
        body: payload,
    });
}

export function updateDictionary(payload: UpdateDictionaryPayload) {
    return request<unknown>("/api/admin/dictionary/schema", {
        method: "PATCH",
        body: payload,
    });
}

export function deleteDictionary(payload: DeleteDictionaryPayload) {
    return request<unknown>("/api/admin/dictionary/schema", {
        method: "DELETE",
        body: payload,
    });
}

/* =========================
   DICTIONARY GROUP
========================= */

export function getDictionaryGroups(params: GetDictionaryGroupsParams) {
    return request<DictionaryGroupListResponse>(
        `/api/admin/dictionary/group${buildQuery({
            page: params.page,
            pageSize: params.pageSize,
            id: params.id,
        })}`,
        {
            method: "GET",
        },
    );
}

export function createDictionaryGroup(payload: CreateDictionaryGroupPayload) {
    return request<unknown>("/api/admin/dictionary/group", {
        method: "PUT",
        body: payload,
    });
}

export function updateDictionaryGroup(payload: UpdateDictionaryGroupPayload) {
    return request<unknown>("/api/admin/dictionary/group", {
        method: "PATCH",
        body: payload,
    });
}

export function deleteDictionaryGroup(payload: DeleteDictionaryGroupPayload) {
    return request<unknown>("/api/admin/dictionary/group", {
        method: "DELETE",
        body: payload,
    });
}