export function capitalize(s: string): string {
  if (s.length === 0) {
    return s;
  }
  return s[0].toUpperCase() + s.slice(1);
}

export function truncate(s: string, maxLength: number, suffix = "..."): string {
  if (maxLength < 0) {
    throw new Error("maxLength must be non-negative");
  }
  if (s.length <= maxLength) {
    return s;
  }
  if (maxLength <= suffix.length) {
    return suffix.slice(0, maxLength);
  }
  return s.slice(0, maxLength - suffix.length) + suffix;
}

export function isPalindrome(s: string): boolean {
  const normalized = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized === normalized.split("").reverse().join("");
}
