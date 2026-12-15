/** GitHub Pages project path; prazdne pro lokal, Vercel a vlastni domenu. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;

  let rest = path;
  if (basePath) {
    while (rest === basePath || rest.startsWith(`${basePath}/`)) {
      rest = rest === basePath ? "/" : rest.slice(basePath.length) || "/";
    }
  }
  if (!rest.startsWith("/")) rest = `/${rest}`;
  return basePath ? `${basePath}${rest}` : rest;
}
