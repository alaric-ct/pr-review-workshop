import { AbstractFieldDefinition } from "../core/AbstractFieldDefinition";
import { FieldKind } from "../core/FieldTypes";

export class RoofTypeField extends AbstractFieldDefinition<string> {
    constructor() {
        super({
            key: "roofType",
            labelKey: "quote.roofType",
            kind: FieldKind.Select,
            order: 30,
            version: 1,
        });
    }
}
