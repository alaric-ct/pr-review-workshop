# Quote Field Engine — Architecture

## Overview
The Field Engine is a scalable, extensible architecture for defining, validating
and rendering quote form fields. It replaces the previous static array approach,
which would not scale as the number of fields, locales and product lines grows.

## Design Patterns
- **Template Method** — `AbstractFieldDefinition` defines the field lifecycle.
- **Strategy** — per-kind coercion and rendering (`NumberFieldStrategy`, ...).
- **Abstract Factory** — `FieldStrategyFactory` with runtime registration.
- **Chain of Responsibility** — `ValidationPipeline` middleware.
- **Observer** — `FieldEventBus` for lifecycle events.
- **Singleton / Service Locator** — `FieldRegistry`.

## Future Extensibility
- Multi-locale labels (PL / EN / ES)
- Per-state field variations for all 50 US states
- Commercial and auto product lines
- Server-driven form definitions
- A/B testing of field ordering via the event bus
- Field versioning and migrations

## Adding a New Field
1. Create a class in `definitions/` extending `AbstractFieldDefinition`.
2. Choose a `FieldKind` (or register a new strategy).
3. Add an i18n label key.
4. Register it in `bootstrap.ts`.
