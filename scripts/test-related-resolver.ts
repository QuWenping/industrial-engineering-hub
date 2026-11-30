import { getAllCalculators } from "../src/lib/calculator/loader";
import { getAllDocMeta } from "../src/lib/mdx";
import {
  createRelatedTitleRegistry,
  getRelatedTitleRegistry,
  normalizeRelatedHref,
  readableRelatedFallback,
  resolveRelatedLinks,
} from "../src/lib/seo/related-links";

let passed = 0;
let failed = 0;

function check(name: string, condition: boolean, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`PASS ${name}`);
  } else {
    failed += 1;
    console.error(`FAIL ${name}${detail ? `: ${detail}` : ""}`);
  }
}

const registry = getRelatedTitleRegistry();
const sources = ["materials", "guides"].flatMap((dir) =>
  getAllDocMeta(dir, `/${dir}`),
);
const sourceResults = sources.map((source) => ({
  source,
  links: resolveRelatedLinks(source.frontmatter.related ?? [], registry),
}));
const rows = sourceResults.flatMap(({ source, links }) =>
  links.map((link) => ({
    source,
    sourceType: source.urlPath.split("/")[1],
    sourceSlug: source.slug,
    link,
  })),
);
const valid = rows.filter(({ link }) => link.targetExists);
const missing = rows.filter(({ link }) => !link.targetExists);
const duplicates = rows.filter(({ link }) => link.duplicateWithinSource);

check("Material + Guide related total is 525", rows.length === 525, String(rows.length));
check("valid related targets total is 494", valid.length === 494, String(valid.length));
check("missing related targets total is 31", missing.length === 31, String(missing.length));
check("related title resolution succeeds for every valid target", valid.every(({ link }) => link.titleResolved && link.label.length > 0));
check("missing targets receive readable fallback labels", missing.every(({ link }) => link.label === readableRelatedFallback(link.href) && link.label.length > 0));
check("unique missing target URL count is 24", new Set(missing.map(({ link }) => link.href)).size === 24);
check("duplicate related entries total is 1", duplicates.length === 1, String(duplicates.length));

const orderPreserved = sourceResults.every(({ source, links }) => {
  const expected = (source.frontmatter.related ?? []).map(normalizeRelatedHref);
  return links.length === expected.length && links.every((link, index) => link.href === expected[index] && link.index === index);
});
check("raw related order and source length are unchanged", orderPreserved);

const anchorRows = rows.filter(({ link }) => link.href.length > 0);
check(
  "all 525 related entries render as anchors with original normalized hrefs",
  anchorRows.length === 525 &&
    sourceResults.every(({ source, links }) => {
      const expected = (source.frontmatter.related ?? []).map(normalizeRelatedHref);
      return links.every((link, index) => link.href === expected[index]);
    }),
  String(anchorRows.length),
);
check(
  "all 31 missing targets preserve their normalized original hrefs",
  missing.length === 31 &&
    missing.every(({ source, link }) =>
      link.href === (source.frontmatter.related ?? []).map(normalizeRelatedHref)[link.index],
    ),
);
check(
  "missing targets resolve as existing=false and titleResolved=false",
  missing.every(({ link }) => !link.targetExists && !link.titleResolved),
);
check(
  "fallback labels never fabricate a path or URL",
  missing.every(({ link }) =>
    link.label.length > 0 && !link.label.startsWith("/") && !link.label.includes("://") && !link.label.includes("/"),
  ),
);

const emptyTitleRegistry = createRelatedTitleRegistry([
  { path: "/materials/exists-without-readable-title", title: "" },
]);
const unreadableTitle = resolveRelatedLinks(
  ["/materials/exists-without-readable-title"],
  emptyTitleRegistry,
)[0];
check(
  "existing target with unreadable title keeps href and uses fallback",
  unreadableTitle.targetExists &&
    !unreadableTitle.titleResolved &&
    unreadableTitle.href === "/materials/exists-without-readable-title" &&
    unreadableTitle.label === "Exists Without Readable Title",
);

const duplicate = duplicates[0];
check(
  "natural-gas duplicate remains present at index 5",
  duplicate?.sourceSlug === "natural-gas" &&
    duplicate.sourceType === "materials" &&
    duplicate.link.index === 5 &&
    duplicate.link.href === "/guides/compressible-flow-basics",
  duplicate ? `${duplicate.sourceSlug}#${duplicate.link.index}` : "none",
);

check(
  "Pipe Flow Calculator Hub title resolves",
  registry.get("/tools/pipe-flow-cluster") === "Pipe Flow Calculator Hub",
);
check(
  "Pressure Vessel Engineering Hub title resolves",
  registry.get("/tools/pressure-vessel-cluster") === "Pressure Vessel Engineering Hub",
);

const calculators = getAllCalculators();
const calculatorRelated = calculators.flatMap((calculator) =>
  (calculator.content.related ?? []).map((raw) => ({
    raw,
    resolver: resolveRelatedLinks([raw], registry)[0],
  })),
);
check("Calculator related total is 551", calculatorRelated.length === 551, String(calculatorRelated.length));
check("Calculator related targets remain fully valid", calculatorRelated.every(({ resolver }) => resolver.targetExists && resolver.label.length > 0));
check(
  "Calculator related output does not change href",
  calculatorRelated.every(({ raw, resolver }) => resolver.href === `/tools/${raw}`),
);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
