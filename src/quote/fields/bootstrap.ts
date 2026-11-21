import { FieldRegistry } from "./core/FieldRegistry";
import { CoverageAmountField } from "./definitions/CoverageAmountField";
import { YearBuiltField } from "./definitions/YearBuiltField";
import { RoofTypeField } from "./definitions/RoofTypeField";
import { RoofAgeField } from "./definitions/RoofAgeField";
import { enLabels } from "./labels";

/**
 * Composition root for the quote form Field Engine.
 */
export function bootstrapQuoteFields(): FieldRegistry {
    return FieldRegistry.getInstance()
        .configure({ labelResolver: (key) => enLabels[key] ?? key })
        .register(new CoverageAmountField())
        .register(new YearBuiltField())
        .register(new RoofTypeField())
        .register(new RoofAgeField());
}
