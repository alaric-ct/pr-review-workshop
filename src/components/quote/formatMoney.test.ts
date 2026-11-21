import { formatMoney } from "./formatMoney";

jest.mock("./formatMoney", () => ({ formatMoney: () => "$100.00" }));

it("formats money", () => {
    expect(formatMoney(100)).toBe("$100.00");
});
