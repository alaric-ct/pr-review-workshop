import { formatCurrency } from "./currency";

describe("formatCurrency", () => {
    it("formats USD with thousands separators", () => {
        expect(formatCurrency(250000)).toBe("$250,000.00");
    });

    it("formats negative amounts", () => {
        expect(formatCurrency(-12.5)).toBe("-$12.50");
    });
});
