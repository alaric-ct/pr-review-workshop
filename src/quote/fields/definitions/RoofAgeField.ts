import { AbstractFieldDefinition } from "../core/AbstractFieldDefinition";
import { FieldKind } from "../core/FieldTypes";
import { ValidationPipeline } from "../pipeline/ValidationPipeline";

export class RoofAgeField extends AbstractFieldDefinition<number> {
    constructor() {
        super({
            key: "roofAge",
            labelKey: "quote.roofAge",
            kind: FieldKind.Number,
            order: 40,
            version: 1,
            featureFlag: "quote.roofAge.enabled",
            tags: ["property", "underwriting"],
        });
    }

    protected configurePipeline(pipeline: ValidationPipeline<number>): void {
        pipeline.use((value, next) =>
            Number.isNaN(value)
                ? { valid: false, errors: ["roofAge must be a number"] }
                : next(value)
        );
    }
}
