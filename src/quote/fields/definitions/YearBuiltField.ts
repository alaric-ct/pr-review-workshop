import { AbstractFieldDefinition } from "../core/AbstractFieldDefinition";
import { FieldKind } from "../core/FieldTypes";

export class YearBuiltField extends AbstractFieldDefinition<number> {
    constructor() {
        super({
            key: "yearBuilt",
            labelKey: "quote.yearBuilt",
            kind: FieldKind.Number,
            order: 20,
            version: 1,
        });
    }
}
