import { Quote } from "../../quoteSchema";

/**
 * Canonical field kinds supported by the Field Engine.
 * Designed to be extended as new input modalities are introduced
 * (e.g. date pickers, geolocation, file uploads, multi-step wizards).
 */
export enum FieldKind {
    Text = "text",
    Number = "number",
    Select = "select",
}

export type FieldKey = keyof Quote;

export interface FieldMetadata {
    readonly key: FieldKey;
    readonly labelKey: string; // i18n key, resolved by the LabelResolver
    readonly kind: FieldKind;
    readonly order: number;
    readonly version: number; // schema versioning for future migrations
    readonly featureFlag?: string;
    readonly tags?: ReadonlyArray<string>;
}

export interface ResolvedField {
    name: FieldKey;
    label: string;
    type: "text" | "number" | "select";
}

export type ValidationResult =
    { valid: true } | { valid: false; errors: string[] };
