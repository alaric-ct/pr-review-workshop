import { ValidationResult } from "../core/FieldTypes";

export type ValidationMiddleware<TValue> = (
    value: TValue,
    next: (value: TValue) => ValidationResult
) => ValidationResult;

/**
 * Chain-of-responsibility validation pipeline.
 * Middleware are executed in registration order; any middleware may
 * short-circuit the chain by returning an invalid result.
 */
export class ValidationPipeline<TValue> {
    private readonly middleware: ValidationMiddleware<TValue>[] = [];

    use(mw: ValidationMiddleware<TValue>): this {
        this.middleware.push(mw);
        return this;
    }

    run(value: TValue): ValidationResult {
        const dispatch = (index: number, current: TValue): ValidationResult => {
            const mw = this.middleware[index];
            if (!mw) return { valid: true };
            return mw(current, (next) => dispatch(index + 1, next));
        };
        return dispatch(0, value);
    }
}
