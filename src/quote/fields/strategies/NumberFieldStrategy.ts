import { FieldStrategy } from "./FieldStrategy";

export class NumberFieldStrategy implements FieldStrategy<number> {
    coerce(value: unknown): number {
        return typeof value === "number" ? value : Number(value);
    }
    htmlType(): "number" {
        return "number";
    }
}
