type FieldEvent = "field:constructed" | "field:resolved" | "field:registered";
type Listener = (payload: Record<string, unknown>) => void;

/**
 * Lightweight pub/sub bus for field lifecycle events.
 * Enables future analytics, audit logging and A/B testing integrations
 * without coupling field definitions to those concerns.
 */
export class FieldEventBus {
    private static instance: FieldEventBus | undefined;
    private readonly listeners = new Map<FieldEvent, Set<Listener>>();

    private constructor() {}

    static getInstance(): FieldEventBus {
        if (!FieldEventBus.instance) {
            FieldEventBus.instance = new FieldEventBus();
        }
        return FieldEventBus.instance;
    }

    on(event: FieldEvent, listener: Listener): () => void {
        if (!this.listeners.has(event)) this.listeners.set(event, new Set());
        this.listeners.get(event)!.add(listener);
        return () => this.listeners.get(event)?.delete(listener);
    }

    emit(event: FieldEvent, payload: Record<string, unknown>): void {
        this.listeners.get(event)?.forEach((l) => l(payload));
    }
}
