/**
 * Utility for sanitizing form input data.
 */

export function sanitizeString(value: string | null | undefined): string {
    if (!value) return "";
    // Trim leading and trailing whitespace
    let sanitized = value.trim();
    // Basic XSS prevention for text areas/inputs that don't allow HTML
    // (Note: The backend should also do this, but frontend defense is good practice)
    sanitized = sanitized.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gim, "");

    return sanitized;
}

/**
 * Sanitize an entire object of form data.
 */
export function sanitizeData<T extends Record<string, any>>(data: T): T {
    const sanitized = { ...data };
    for (const key in sanitized) {
        if (typeof sanitized[key] === "string") {
            sanitized[key] = sanitizeString(sanitized[key]) as any;
        } else if (typeof sanitized[key] === "object" && sanitized[key] !== null && !Array.isArray(sanitized[key])) {
            sanitized[key] = sanitizeData(sanitized[key]);
        }
    }
    return sanitized;
}
