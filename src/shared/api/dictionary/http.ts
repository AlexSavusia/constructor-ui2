export type RequestOptions = Omit<RequestInit, "body"> & {
    body?: unknown;
};

async function parseResponse<T>(response: Response): Promise<T> {
    if (response.status === 204) {
        return undefined as T;
    }

    const contentType = response.headers.get("content-type");

    if (contentType?.includes("application/json")) {
        return response.json() as Promise<T>;
    }

    return response.text() as T;
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
    const { body, headers, ...restOptions } = options;

    const response = await fetch(url, {
        ...restOptions,
        headers: {
            "Content-Type": "application/json",
            ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        let errorMessage = `Request failed with status ${response.status}`;

        try {
            const errorBody = await parseResponse<unknown>(response);

            if (typeof errorBody === "string" && errorBody.trim()) {
                errorMessage = errorBody;
            } else if (errorBody && typeof errorBody === "object") {
                errorMessage = JSON.stringify(errorBody);
            }
        } catch {
            // ignore parse error
        }

        throw new Error(errorMessage);
    }

    return parseResponse<T>(response);
}