import { z } from "zod";
import { parser } from "./parser";

const schema = z.object({ id: z.string(), count: z.number() });

describe("parser", () => {
    beforeEach(() =>
        jest.spyOn(console, "error").mockImplementation(() => undefined)
    );
    afterEach(() => jest.restoreAllMocks());

    it("parses a valid JSON string", () => {
        expect(parser('{"id":"a","count":2}', schema)).toEqual({
            id: "a",
            count: 2,
        });
    });

    it("accepts an already-parsed object", () => {
        expect(parser({ id: "a", count: 2 }, schema)).toEqual({
            id: "a",
            count: 2,
        });
    });

    it("returns null and logs the custom message on invalid JSON", () => {
        expect(parser("{not json", schema, "bad payload")).toBeNull();
        expect(console.error).toHaveBeenCalledWith(
            "bad payload",
            expect.anything()
        );
    });

    it("returns null when the schema does not match", () => {
        expect(parser({ id: 1 }, schema)).toBeNull();
    });
});
