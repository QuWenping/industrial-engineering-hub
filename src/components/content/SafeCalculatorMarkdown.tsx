import Link from "next/link";
import {
  SafeMarkdownContent,
  type SafeMarkdownContentProps,
} from "@/components/content/safe-markdown-core";

export type { SafeMarkdownBlock } from "@/components/content/safe-markdown-core";
export { parseSafeMarkdownBlocks } from "@/components/content/safe-markdown-core";

type SafeCalculatorMarkdownProps = Omit<SafeMarkdownContentProps, "renderInternalLink">;

export function SafeCalculatorMarkdown({
  source,
  knownPaths,
}: SafeCalculatorMarkdownProps) {
  return (
    <SafeMarkdownContent
      source={source}
      knownPaths={knownPaths}
      renderInternalLink={({ href, label }) => (
        <Link href={href} className="text-engineering-blue hover:underline">
          {label}
        </Link>
      )}
    />
  );
}
