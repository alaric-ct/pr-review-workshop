import { quoteSummary } from "./quoteForm";

describe("quoteSummary", () => {
    it("summarises a quote using the shared currency formatter", () => {
        expect(
            quoteSummary({
                quoteId: "q1",
                agentId: "a1",
                coverageAmount: 300000,
                yearBuilt: 1998,
                roofType: "ASPHALT",
            })
        ).toBe("$300,000.00 coverage, built 1998, ASPHALT roof");
    });
});
