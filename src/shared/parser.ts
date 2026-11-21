import { ZodSchema } from "zod";
import { logErr } from "./logger";

/**
 * Generic parser: JSON string (or already-parsed object) -> validated type.
 * Use this instead of writing a custom try/catch parser per type.
 * The only thing that should be custom is the error message.
 */
export function parser<T>(
    data: unknown,
    schema: ZodSchema<T>,
    errMsg = "failed to parse data"
): T | null {
    try {
        const raw = typeof data === "string" ? JSON.parse(data) : data;
        return schema.parse(raw);
    } catch (e) {
        logErr(errMsg, e);
        return null;
    }
}
