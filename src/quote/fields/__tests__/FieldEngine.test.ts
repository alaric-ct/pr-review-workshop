import { FieldRegistry } from "../core/FieldRegistry";
import { FieldEventBus } from "../events/FieldEventBus";
import { ValidationPipeline } from "../pipeline/ValidationPipeline";
import { FieldStrategyFactory } from "../strategies/FieldStrategyFactory";
import { FieldKind } from "../core/FieldTypes";
import { bootstrapQuoteFields } from "../bootstrap";

describe("Field Engine", () => {
    beforeEach(() => FieldRegistry.reset());

    it("resolves fields in order", () => {
        const fields = bootstrapQuoteFields().resolveAll();
        expect(fields.map((f) => f.name)).toEqual([
            "coverageAmount",
            "yearBuilt",
            "roofType",
            "roofAge",
        ]);
    });

    it("hides feature-flagged fields when the flag is off", () => {
        const registry = bootstrapQuoteFields().configure({
            featureFlags: () => false,
        });
        expect(registry.resolveAll().map((f) => f.name)).not.toContain(
            "roofAge"
        );
    });

    it("throws on duplicate registration", () => {
        const registry = bootstrapQuoteFields();
        expect(() => registry.register(registry.get("roofAge")!)).toThrow(
            "Field already registered"
        );
    });

    it("emits lifecycle events", () => {
        const listener = jest.fn();
        FieldEventBus.getInstance().on("field:registered", listener);
        bootstrapQuoteFields();
        expect(listener).toHaveBeenCalledTimes(4);
    });

    it("runs validation middleware in order and short-circuits", () => {
        const calls: string[] = [];
        const pipeline = new ValidationPipeline<number>()
            .use((v, next) => (calls.push("a"), next(v)))
            .use(() => (calls.push("b"), { valid: false, errors: ["nope"] }))
            .use((v, next) => (calls.push("c"), next(v)));
        expect(pipeline.run(1)).toEqual({ valid: false, errors: ["nope"] });
        expect(calls).toEqual(["a", "b"]);
    });

    it("creates strategies for every built-in kind", () => {
        expect(FieldStrategyFactory.create(FieldKind.Number).htmlType()).toBe(
            "number"
        );
        expect(FieldStrategyFactory.create(FieldKind.Text).htmlType()).toBe(
            "text"
        );
        expect(FieldStrategyFactory.create(FieldKind.Select).htmlType()).toBe(
            "select"
        );
    });

    it("throws for an unknown field kind", () => {
        expect(() => FieldStrategyFactory.create("date" as FieldKind)).toThrow(
            "No strategy registered"
        );
    });
});
