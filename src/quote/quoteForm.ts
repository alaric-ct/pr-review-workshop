import { formatCurrency } from '../shared/format/currency';
import { Quote } from './quoteSchema';

export type FormField = { name: keyof Quote; label: string; type: 'text' | 'number' | 'select' };

export const quoteFormFields: FormField[] = [
  { name: 'coverageAmount', label: 'Coverage amount', type: 'number' },
  { name: 'yearBuilt', label: 'Year built', type: 'number' },
  { name: 'roofType', label: 'Roof type', type: 'select' },
];

export function quoteSummary(quote: Quote): string {
  return `${formatCurrency(quote.coverageAmount)} coverage, built ${quote.yearBuilt}, ${quote.roofType} roof`;
}
