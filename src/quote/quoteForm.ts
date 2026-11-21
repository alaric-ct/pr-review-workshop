import { formatMoney } from "../components/quote/formatMoney";
import { Quote } from "./quoteSchema";
import { bootstrapQuoteFields, ResolvedField } from "./fields";

export type FormField = ResolvedField;

export const quoteFormFields: FormField[] = bootstrapQuoteFields().resolveAll();

export function quoteSummary(quote: Quote): string {
    return `${formatMoney(quote.coverageAmount)} coverage, built ${quote.yearBuilt}, ${quote.roofType} roof`;
}
