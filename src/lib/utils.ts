export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildConceptHref(basePath: string, slug: string): string {
  if (!slug || slug === "/") {
    return basePath;
  }
  const cleanBase = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  const cleanSlug = slug.startsWith("/") ? slug : `/${slug}`;
  return `${cleanBase}${cleanSlug}`;
}

export function hasConfirmedContact(value?: string): value is string {
  return Boolean(value && value.trim().length > 0);
}
