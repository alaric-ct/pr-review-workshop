import { toIsoDate, yearsSince } from "./date";

describe("date utils", () => {
    it("computes years since a given year", () => {
        expect(yearsSince(2000, new Date("2026-06-01"))).toBe(26);
    });

    it("formats an ISO date", () => {
        expect(toIsoDate(new Date("2026-11-21T10:00:00Z"))).toBe("2026-11-21");
    });
});
