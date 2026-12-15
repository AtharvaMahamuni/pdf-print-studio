export function ensureTrailingSlash(path: string): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const pathname = match ? match[1] : path;
  const suffix = match ? match[2] : '';
  if (!pathname || pathname === '/' || pathname.endsWith('/')) {
    return `${pathname || '/'}${suffix}`;
  }
  if (/\.[a-z0-9]+$/i.test(pathname)) {
    return `${pathname}${suffix}`;
  }
  return `${pathname}/${suffix}`;
}

export function ensureTrailingSlashUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.pathname = ensureTrailingSlash(parsed.pathname || '/');
    return parsed.toString();
  } catch {
    return ensureTrailingSlash(rawUrl);
  }
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  if (path === '/') return normalizedBase ? `${normalizedBase}/` : '/';
  const cleanPath = ensureTrailingSlash(path.startsWith('/') ? path : `/${path}`);
  return `${normalizedBase}${cleanPath}`;
}

export function resolveSitePrefix(site: URL | undefined, fallbackOrigin: string): string {
  const siteOrigin = (site?.toString() || fallbackOrigin).replace(/\/$/, '');
  const baseUrl =
    import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${siteOrigin}${baseUrl}`;
}

export function resolveCanonicalUrl(
  site: URL | undefined,
  fallbackOrigin: string,
  routePath: string
): string {
  const prefix = resolveSitePrefix(site, fallbackOrigin);
  const cleanPath = ensureTrailingSlash(routePath.startsWith('/') ? routePath : `/${routePath}`);
  return `${prefix}${cleanPath}`;
}
