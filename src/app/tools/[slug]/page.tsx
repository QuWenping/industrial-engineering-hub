import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CalculatorCard } from "@/components/calculator/CalculatorCard";
import { EngineeringCTA } from "@/components/EngineeringCTA";
import { SafeCalculatorMarkdown } from "@/components/content/SafeCalculatorMarkdown";
import { RelatedGuides } from "@/components/calculator/RelatedGuides";
import { constructMetadata, schemaBreadcrumb, schemaSoftwareApplication, schemaFAQ } from "@/components/seo/SEO";
import { applyApprovedTitleOverride } from "@/lib/seo/approved-title-overrides";
import { getCalculatorBySlug, getAllCalculatorSlugs } from "@/lib/calculator/loader";
import { getAllDocSlugs } from "@/lib/mdx";
import { getMaterialOptions } from "@/lib/calculator/materials";
import { getRelatedGuidesForCalculator } from "@/lib/seo/calculator-guide-relationships";
import { ChevronRight } from "lucide-react";

// Next.js 16: params is a Promise
type Props = {
  params: Promise<{ slug: string }>;
};

const STATIC_CALCULATOR_CONTENT_PATHS = [
  "/",
  "/about",
  "/contact",
  "/data-sources",
  "/disclaimer",
  "/editorial-process",
  "/enterprise",
  "/guides",
  "/industries",
  "/materials",
  "/methodology",
  "/privacy",
  "/projects",
  "/reference",
  "/services",
  "/terms",
  "/tools",
  "/tools/metal-weight-cluster",
  "/tools/pipe-flow-cluster",
  "/tools/pressure-vessel-cluster",
];

const KNOWN_CALCULATOR_CONTENT_PATHS: ReadonlySet<string> = new Set([
  ...STATIC_CALCULATOR_CONTENT_PATHS,
  ...getAllCalculatorSlugs().map((slug) => `/tools/${slug}`),
  ...["guides", "materials", "industries", "services", "projects"].flatMap((dir) =>
    getAllDocSlugs(dir).map((slug) => `/${dir}/${slug}`),
  ),
]);

export async function generateStaticParams() {
  const slugs = getAllCalculatorSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) return constructMetadata({ title: "Calculator Not Found", description: "The requested calculator could not be found.", path: `/tools/${slug}` });

  return applyApprovedTitleOverride(
    `/tools/${slug}`,
    constructMetadata({
      title: calc.seo.title,
      description: calc.seo.description,
      path: `/tools/${slug}`,
      type: "software-application",
      keywords: [calc.seo.keyword, calc.category.toLowerCase(), "engineering calculator"],
    }),
  );
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) notFound();

  const materials = getMaterialOptions();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.industrialengineeringstudio.com";
  const pageUrl = `${baseUrl}/tools/${slug}`;

  const jsonLd = [
    schemaSoftwareApplication({
      name: calc.name,
      description: calc.description,
      url: pageUrl,
      category: calc.category,
    }),
    schemaBreadcrumb([
      { name: "Home", url: baseUrl },
      { name: "Tools", url: `${baseUrl}/tools` },
      { name: calc.name, url: pageUrl },
    ]),
    ...(calc.content.faq
      ? [schemaFAQ(calc.content.faq.map((f) => ({ question: f.q, answer: f.a })))]
      : []),
  ];

  return (
    <div className="bg-light-bg min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight className="h-4 w-4" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/tools" />}>Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronRight className="h-4 w-4" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>{calc.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{calc.category}</Badge>
            {calc.visualization?.type?.startsWith("three-") ? (
              <Badge className="bg-engineering-blue text-white font-bold">3D</Badge>
            ) : calc.visualization ? (
              <Badge className="bg-ai-glow/20 text-engineering-blue border border-ai-glow/40 font-bold">2D</Badge>
            ) : null}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-3">{calc.name}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{calc.description}</p>
        </div>

        {/* Calculator */}
        <CalculatorCard calculator={calc} materials={materials} />

        {/* Content sections */}
        <div className="mt-12 space-y-8">
          {/* Introduction */}
          {calc.content.introduction && (
            <section>
              <h2 className="text-xl font-bold text-navy mb-3">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">{calc.content.introduction}</p>
            </section>
          )}

          <Separator />

          {/* How It Works */}
          <section>
            <h2 className="text-xl font-bold text-navy mb-3">How This Calculator Works</h2>
            <div className="space-y-4">
              {calc.formula.explanation && (
                <p className="text-muted-foreground leading-relaxed">{calc.formula.explanation}</p>
              )}
              {calc.content.formula_explanation && (
                <p className="text-muted-foreground leading-relaxed">{calc.content.formula_explanation}</p>
              )}
              <div className="rounded-lg bg-engineering-blue/5 border border-engineering-blue/20 p-4">
                <p className="text-sm text-navy font-medium mb-2">Step-by-step process:</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Enter your input values in the calculator above</li>
                  <li>The engine converts all inputs to SI base units (meters, kg, Pa)</li>
                  <li>The formula is evaluated: <code className="font-mono text-engineering-blue">{calc.formula.expression}</code></li>
                  <li>Result is formatted with the appropriate unit and precision</li>
                </ol>
              </div>
            </div>
          </section>

          <Separator />

          {/* Example */}
          {calc.content.example && (
            <section>
              <h2 className="text-xl font-bold text-navy mb-3">Calculation Example</h2>
              <Card className="border-border/60 bg-white">
                <CardContent className="p-6">
                  {calc.content.example.description && (
                    <p className="text-muted-foreground mb-4">{calc.content.example.description}</p>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Inputs: </span>
                      <code className="font-mono text-navy">
                        {Object.entries(calc.content.example.inputs)
                          .map(([k, v]) => `${k}=${v}`)
                          .join(", ")}
                      </code>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Result: </span>
                      <code className="font-mono text-accent-green font-semibold">
                        {calc.content.example.result} {calc.result.unit}
                      </code>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          )}

          {/* Extended Sections */}
          {calc.content.sections && calc.content.sections.length > 0 && (
            <>
              {calc.content.sections.map((s, i) => (
                <div key={i}>
                  <section>
                    <h2 className="text-xl font-bold text-navy mb-3">{s.heading}</h2>
                    <SafeCalculatorMarkdown
                      source={s.body}
                      knownPaths={KNOWN_CALCULATOR_CONTENT_PATHS}
                    />
                  </section>
                  <Separator />
                </div>
              ))}
            </>
          )}

          {/* Applications */}
          {calc.content.applications && calc.content.applications.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-navy mb-3">Engineering Applications</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {calc.content.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <span className="text-engineering-blue mt-1">•</span>
                    {app}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* FAQ */}
          {calc.content.faq && calc.content.faq.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-navy mb-4">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {calc.content.faq.map((item, i) => (
                  <Card key={i} className="border-border/60">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-navy text-base">{item.q}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Related */}
          {calc.content.related && calc.content.related.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-navy mb-3">Related Calculators</h2>
              <div className="flex flex-wrap gap-2">
                {calc.content.related.map((rel) => {
                  const relCalc = getCalculatorBySlug(rel);
                  return (
                    <Link key={rel} href={`/tools/${rel}`}>
                      <Badge
                        variant="outline"
                        className="hover:bg-engineering-blue/5 hover:text-engineering-blue hover:border-engineering-blue/30 cursor-pointer"
                      >
                        {relCalc?.name || rel}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Related Guides (Internal Linking - SEO) */}
          <RelatedGuides guides={getRelatedGuidesForCalculator(slug)} />

          {/* Engineering Consultation CTA */}
          <EngineeringCTA toolName={calc.name} />

          {/* Engineering Disclaimer + E-E-A-T */}
          <section className="rounded-lg bg-navy/[0.03] border border-navy/10 p-6 space-y-4">
            <div className="text-sm text-muted-foreground">
              <strong className="text-navy">Engineering Disclaimer:</strong> Calculations are for reference and
              educational purposes only. Always verify results independently for engineering design.
              See <Link href="/disclaimer" className="text-engineering-blue hover:underline">full disclaimer</Link>.
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground border-t border-border/40 pt-3">
              <div>
                <span className="font-semibold text-navy">Reviewed by:</span> Industrial Engineering Team
              </div>
              <div>
                <span className="font-semibold text-navy">References:</span> ASME B31.3, ASTM A36, Perry's Chemical Engineers' Handbook
              </div>
              <div>
                <span className="font-semibold text-navy">Methodology:</span>{" "}
                <Link href="/methodology" className="text-engineering-blue hover:underline">Engineering calculation methodology</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}



