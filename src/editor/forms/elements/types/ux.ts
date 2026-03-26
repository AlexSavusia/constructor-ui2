
// -------------------------------------------------
// UX
// -------------------------------------------------

import type {ActionRule} from "../../../logic/engine/types.ts";
import type {FormTheme, TabOption} from "./index.ts";

export type FormTabsCustomOptions = {
    __typ: "tabs"
    options: TabOption[] // options for tabs
    stretch?: boolean // whether tabs should stretch to fill available width
    theme?: FormTheme
};

// btn for triggering form transition. transition rules are defined in transitionRules property, which is an array of action rules. when button is clicked, all action rules are evaluated and if any of them returns true, form transition is triggered.
export type FormTransitionButtonCustomOptions = {
    __typ: "transition_button"
    transitionRules: ActionRule[]
    text?: string
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"
    size?: "sm" | "md" | "lg"
    iconLeft?: string
    iconRight?: string
    fullWidth?: boolean
    theme?: FormTheme
};