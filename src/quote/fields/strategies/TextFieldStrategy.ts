import { FieldStrategy } from "./FieldStrategy";

export class TextFieldStrategy implements FieldStrategy<string> {
    coerce(value: unknown): string {
        return String(value ?? "");
    }
    htmlType(): "text" {
        return "text";
    }
}
