import { getAllCalculators } from "@/lib/calculator/loader";
import { getAllDocMeta } from "@/lib/mdx";

export interface RelatedTitleEntry {
  path: string;
  title: string;
}

export interface ResolvedRelatedLink {
  index: number;
  raw: string;
  href: string;
  label: string;
  targetExists: boolean;
  titleResolved: boolean;
  duplicateWithinSource: boolean;
}

const STATIC_RELATED_TITLES: RelatedTitleEntry[] = [
  { path: "/tools/pipe-flow-cluster", title: "Pipe Flow Calculator Hub" },
  { path: "/tools/pressure-vessel-cluster", title: "Pressure Vessel Engineering Hub" },
  { path: "/tools/metal-weight-cluster", title: "Metal Weight Calculator Hub" },
];

const FALLBACK_ACRONYMS = new Set([
  "api",
  "asme",
  "astm",
  "cv",
  "dn",
  "hvac",
  "hdpe",
  "id",
  "npsh",
  "od",
]);

function normalizeRegistryPath(value: string): string {
  const withLeadingSlash = value.startsWith("/") ? value : `/${value}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function createRelatedTitleRegistry(
  entries: readonly RelatedTitleEntry[],
): ReadonlyMap<string, string> {
  const registry = new Map<string, string>();
  for (const entry of entries) {
    // Presence and title readability are separate states. Keeping an empty
    // title in the registry preserves target existence without inventing one.
    registry.set(normalizeRegistryPath(entry.path), entry.title.trim());
  }
  return registry;
}

export function normalizeRelatedHref(raw: string): string {
  return raw.startsWith("/") ? raw : `/tools/${raw}`;
}

export function readableRelatedFallback(href: string): string {
  const path = href.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  const segment = path.split("/").filter(Boolean).at(-1) ?? "";
  let decoded = segment;
  try {
    decoded = decodeURIComponent(segment);
  } catch {
    // Keep the original segment when percent-decoding is malformed.
  }

  return decoded
    .split(/[-_]+/)
    .filter(Boolean)
    .map((token) =>
      FALLBACK_ACRONYMS.has(token.toLocaleLowerCase())
        ? token.toLocaleUpperCase()
        : `${token.charAt(0).toLocaleUpperCase()}${token.slice(1)}`,
    )
    .join(" ");
}

export function resolveRelatedLinks(
  related: readonly string[],
  registry: ReadonlyMap<string, string>,
): ResolvedRelatedLink[] {
  const seen = new Set<string>();

  return related.map((raw, index) => {
    const href = normalizeRelatedHref(raw);
    const duplicateWithinSource = seen.has(href);
    seen.add(href);
    const resolvedTitle = registry.get(href) ?? "";
    const targetExists = registry.has(href);
    const titleResolved = targetExists && resolvedTitle.length > 0;

    return {
      index,
      raw,
      href,
      label: resolvedTitle || readableRelatedFallback(href) || "Related page",
      targetExists,
      titleResolved,
      duplicateWithinSource,
    };
  });
}

export function getRelatedTitleRegistry(): ReadonlyMap<string, string> {
  const entries: RelatedTitleEntry[] = [...STATIC_RELATED_TITLES];

  for (const calculator of getAllCalculators()) {
    entries.push({ path: `/tools/${calculator.id}`, title: calculator.name });
  }

  for (const dir of ["guides", "materials", "industries", "services", "projects"]) {
    for (const doc of getAllDocMeta(dir, `/${dir}`)) {
      entries.push({ path: doc.urlPath, title: doc.frontmatter.title });
    }
  }

  return createRelatedTitleRegistry(entries);
}