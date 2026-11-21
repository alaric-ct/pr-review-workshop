export function logInfo(message: string, meta?: unknown): void {
    console.info(message, meta ?? "");
}

export function logErr(message: string, error?: unknown): void {
    console.error(message, error ?? "");
}
