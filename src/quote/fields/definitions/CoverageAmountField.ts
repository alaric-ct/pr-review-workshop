import { AbstractFieldDefinition } from "../core/AbstractFieldDefinition";
import { FieldKind } from "../core/FieldTypes";

export class CoverageAmountField extends AbstractFieldDefinition<number> {
    constructor() {
        super({
            key: "coverageAmount",
            labelKey: "quote.coverageAmount",
            kind: FieldKind.Number,
            order: 10,
            version: 1,
        });
    }
}
