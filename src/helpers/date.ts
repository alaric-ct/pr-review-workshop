export function yearsSince(year: number, now: Date = new Date()): number {
    return now.getFullYear() - year;
}

export function toIsoDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}
