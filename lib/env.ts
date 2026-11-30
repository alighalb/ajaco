export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public URL of the site, without a trailing slash. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alighalb.github.io/ajaco").replace(/\/$/, "");
