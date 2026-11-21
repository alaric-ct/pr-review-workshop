import { FieldKind } from "../core/FieldTypes";
import { FieldStrategy } from "./FieldStrategy";
import { NumberFieldStrategy } from "./NumberFieldStrategy";
import { TextFieldStrategy } from "./TextFieldStrategy";
import { SelectFieldStrategy } from "./SelectFieldStrategy";

type StrategyConstructor = new () => FieldStrategy<unknown>;

/**
 * Abstract Factory for field strategies.
 * New field kinds can be plugged in at runtime via `registerStrategy`,
 * enabling third-party or feature-team extensions without core changes.
 */
export class FieldStrategyFactory {
    private static readonly registry = new Map<FieldKind, StrategyConstructor>([
        [FieldKind.Number, NumberFieldStrategy as StrategyConstructor],
        [FieldKind.Text, TextFieldStrategy as StrategyConstructor],
        [FieldKind.Select, SelectFieldStrategy as StrategyConstructor],
    ]);

    static registerStrategy(kind: FieldKind, ctor: StrategyConstructor): void {
        FieldStrategyFactory.registry.set(kind, ctor);
    }

    static create<TValue>(kind: FieldKind): FieldStrategy<TValue> {
        const Ctor = FieldStrategyFactory.registry.get(kind);
        if (!Ctor) {
            throw new Error(`No strategy registered for field kind: ${kind}`);
        }
        return new Ctor() as FieldStrategy<TValue>;
    }
}
