/**
 * On a shared site every account gets its own browser storage keys, so two people
 * using one computer never see each other's notes. The cookie only names the
 * account; it is not a credential. Local development has no account.
 */
export function accountId(): string {
  if (typeof document === "undefined") return "";
  const found = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("parlons_user="));
  const value = found?.slice("parlons_user=".length) || "";
  return /^[a-f0-9]{24}$/.test(value) ? value : "";
}
export function scoped(name: string): string {
  const account = accountId();
  return account ? `${name}:${account}` : name;
}
/** Read a scoped value, adopting data saved before accounts existed exactly once. */
export function readScoped(name: string): string | null {
  const key = scoped(name);
  const value = localStorage.getItem(key);
  if (value !== null || key === name) return value;
  const legacy = localStorage.getItem(name);
  if (legacy === null) return null;
  localStorage.setItem(key, legacy);
  localStorage.removeItem(name);
  return legacy;
}
