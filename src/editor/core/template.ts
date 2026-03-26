import type {FormSchema} from "../forms/types.ts";


export const TEMPLATE_SCHEMA: FormSchema = {
    firstStepKey: "start",
    steps: {
        "start": {
            key: "start",
            meta: {
                label: "Simple step"
            },
            fields: {},
            interactions: {},
            lookups: {}
        }
    },
    meta: {}
}
