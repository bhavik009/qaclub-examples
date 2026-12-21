/**
 * Read an environment variable with an optional fallback.
 * Throws a clear error when a required variable is missing.
 */
export function getEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
