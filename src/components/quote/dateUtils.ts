// Utility functions for handling dates in the quote component
import { z } from "zod";

// Calculate the number of years since the given year
export function getYearsSince(year: number): number {
    // Get the current year
    const currentYear = new Date().getFullYear();
    // Return the difference
    return currentYear - year;
}

// Format a date as YYYY-MM-DD
export function formatDate(date: Date): string {
    return date.toISOString().split("T")[0];
}
