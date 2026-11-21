import { AbstractFieldDefinition } from "./AbstractFieldDefinition";
import { FieldKey, ResolvedField } from "./FieldTypes";
import { FieldEventBus } from "../events/FieldEventBus";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyFieldDefinition = AbstractFieldDefinition<any>;

export type FeatureFlagProvider = (flag: string) => boolean;
export type LabelResolver = (key: string) => string;

/**
 * Central registry for quote form fields (Singleton + Service Locator).
 * Supports feature-flagged fields, deterministic ordering and pluggable
 * label resolution for upcoming i18n support (PL / EN / ES).
 */
export class FieldRegistry {
    private static instance: FieldRegistry | undefined;
    private readonly fields = new Map<FieldKey, AnyFieldDefinition>();
    private featureFlags: FeatureFlagProvider = () => true;
    private labelResolver: LabelResolver = (key) => key;

    private constructor() {}

    static getInstance(): FieldRegistry {
        if (!FieldRegistry.instance) {
            FieldRegistry.instance = new FieldRegistry();
        }
        return FieldRegistry.instance;
    }

    /** Test-only: reset singleton state. */
    static reset(): void {
        FieldRegistry.instance = undefined;
    }

    configure(options: {
        featureFlags?: FeatureFlagProvider;
        labelResolver?: LabelResolver;
    }): this {
        if (options.featureFlags) this.featureFlags = options.featureFlags;
        if (options.labelResolver) this.labelResolver = options.labelResolver;
        return this;
    }

    register(field: AnyFieldDefinition): this {
        if (this.fields.has(field.metadata.key)) {
            throw new Error(`Field already registered: ${field.metadata.key}`);
        }
        this.fields.set(field.metadata.key, field);
        FieldEventBus.getInstance().emit("field:registered", {
            key: field.metadata.key,
        });
        return this;
    }

    get(key: FieldKey): AnyFieldDefinition | undefined {
        return this.fields.get(key);
    }

    resolveAll(): ResolvedField[] {
        return [...this.fields.values()]
            .filter(
                (f) =>
                    !f.metadata.featureFlag ||
                    this.featureFlags(f.metadata.featureFlag)
            )
            .sort((a, b) => a.metadata.order - b.metadata.order)
            .map((f) => f.resolve(this.labelResolver));
    }
}
