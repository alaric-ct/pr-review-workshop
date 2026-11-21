import { FieldMetadata, ResolvedField, ValidationResult } from "./FieldTypes";
import { FieldStrategy } from "../strategies/FieldStrategy";
import { FieldStrategyFactory } from "../strategies/FieldStrategyFactory";
import { ValidationPipeline } from "../pipeline/ValidationPipeline";
import { FieldEventBus } from "../events/FieldEventBus";

/**
 * Base class for all field definitions.
 * Implements the Template Method pattern so that concrete fields only
 * need to declare metadata and (optionally) custom validation middleware.
 */
export abstract class AbstractFieldDefinition<TValue = unknown> {
    protected readonly strategy: FieldStrategy<TValue>;
    protected readonly pipeline: ValidationPipeline<TValue>;

    protected constructor(public readonly metadata: FieldMetadata) {
        this.strategy = FieldStrategyFactory.create<TValue>(metadata.kind);
        this.pipeline = new ValidationPipeline<TValue>();
        this.configurePipeline(this.pipeline);
        FieldEventBus.getInstance().emit("field:constructed", {
            key: metadata.key,
        });
    }

    /** Hook for subclasses to register validation middleware. */
    protected configurePipeline(_pipeline: ValidationPipeline<TValue>): void {
        // no-op by default
    }

    public resolve(labelResolver: (key: string) => string): ResolvedField {
        FieldEventBus.getInstance().emit("field:resolved", {
            key: this.metadata.key,
        });
        return {
            name: this.metadata.key,
            label: labelResolver(this.metadata.labelKey),
            type: this.strategy.htmlType(),
        };
    }

    public validate(value: unknown): ValidationResult {
        const coerced = this.strategy.coerce(value);
        return this.pipeline.run(coerced);
    }
}
