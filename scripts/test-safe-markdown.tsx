import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { SafeMarkdownContent } from "../src/components/content/safe-markdown-core";
import { getAllCalculatorSlugs } from "../src/lib/calculator/loader";
import { getAllDocSlugs } from "../src/lib/mdx";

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

function render(source: string, knownPaths: ReadonlySet<string>) {
  return renderToStaticMarkup(
    <SafeMarkdownContent
      source={source}
      knownPaths={knownPaths}
      renderInternalLink={({ href, label }) => (
        <a href={href} className="text-engineering-blue hover:underline">
          {label}
        </a>
      )}
    />,
  );
}

const knownPaths = new Set([
  "/tools/pipe-flow-calculator",
  "/tools/pressure-drop-calculator",
  "/guides/pressure-drop-pipes",
  "/materials/diesel",
]);

const plain = render("A plain paragraph.", knownPaths);
check("plain paragraph rendered", plain.includes("A plain paragraph.") && plain.includes("<p"));

const bold = render("Use **safe emphasis** carefully.", knownPaths);
check("bold rendered", bold.includes("<strong>safe emphasis</strong>"));

const linked = render("[Pipe Flow Calculator](/tools/pipe-flow-calculator)", knownPaths);
check("known internal link rendered as anchor", linked.includes("href=\"/tools/pipe-flow-calculator\"") && linked.includes("<a"));
check("known internal link keeps readable label", linked.includes("Pipe Flow Calculator"));

const unknownLink = render("[Unknown Tool](/tools/not-found)", knownPaths);
check("unknown internal path emits no anchor", !unknownLink.includes("<a"));
check("unknown internal path remains visible", unknownLink.includes("Unknown Tool (/tools/not-found)"));

const externalLink = render("[External](https://example.com)", knownPaths);
check("external link emits no anchor", !externalLink.includes("<a"));
check("external link remains visible", externalLink.includes("External (https://example.com)"));

const rawHtml = render("<script>alert(1)</script>", knownPaths);
check("raw HTML is escaped", rawHtml.includes("&lt;script&gt;") && !rawHtml.includes("<script>"));

const table = render("| Material | Density |\n| --- | --- |\n| Diesel | 850 |", knownPaths);
check("valid table rendered", table.includes("<table") && table.includes("<th") && table.includes("Diesel"));
check("table content retained", table.includes("Density") && table.includes("850"));

const malformedTable = render("| A | B |\n| --- |\n| keep | row |", knownPaths);
check("malformed table emits no table", !malformedTable.includes("<table"));
check("malformed table does not lose content", malformedTable.includes("keep") && malformedTable.includes("row"));

const empty = render("", knownPaths);
check("empty input does not crash", empty.includes("<div"));

const actualLinks = new Set<string>();
for (const slug of getAllCalculatorSlugs()) {
  const calculator = JSON.parse(
    readFileSync(`content/calculators/${slug}.json`, "utf8"),
  ) as { content?: { sections?: Array<{ body?: string }> } };
  for (const section of calculator.content?.sections ?? []) {
    for (const match of (section.body ?? "").matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
      actualLinks.add(match[2]);
    }
  }
}

const expectedActualLinks = [
  "/tools/pipe-flow-calculator",
  "/tools/pressure-drop-calculator",
  "/guides/pressure-drop-pipes",
];
check(
  "current calculator section links audited",
  actualLinks.size === expectedActualLinks.length &&
    expectedActualLinks.every((href) => actualLinks.has(href)),
  [...actualLinks].join(", "),
);

const contentPathSet = new Set<string>([
  ...getAllCalculatorSlugs().map((slug) => `/tools/${slug}`),
  ...["guides", "materials", "industries", "services", "projects"].flatMap((dir) =>
    getAllDocSlugs(dir).map((slug) => `/${dir}/${slug}`),
  ),
]);
check(
  "all current calculator Markdown links resolve to known content paths",
  [...actualLinks].every((href) => contentPathSet.has(href)),
);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
