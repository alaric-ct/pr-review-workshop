import { FieldStrategy } from "./FieldStrategy";

export class SelectFieldStrategy implements FieldStrategy<string> {
    coerce(value: unknown): string {
        return String(value ?? "");
    }
    htmlType(): "select" {
        return "select";
    }
}
