/**
 * Strategy interface describing how a field kind is coerced and rendered.
 */
export interface FieldStrategy<TValue> {
    coerce(value: unknown): TValue;
    htmlType(): "text" | "number" | "select";
}
