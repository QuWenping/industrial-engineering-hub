import type { ReactNode } from "react";
import { Fragment } from "react";

export type SafeMarkdownBlock =
  | { kind: "paragraph"; line: string }
  | { kind: "table"; rows: string[][] };

export type SafeMarkdownLinkRenderer = (input: {
  href: string;
  label: string;
}) => ReactNode;

const TABLE_SEPARATOR_CELL = /^:?-{3,}:?$/;

function splitTableRow(line: string): string[] {
  const value = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return value.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  if (!line.includes("|")) return false;
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((cell) => TABLE_SEPARATOR_CELL.test(cell));
}

export function parseSafeMarkdownBlocks(source: string): SafeMarkdownBlock[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: SafeMarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    if (!lines[index].trim()) {
      index += 1;
      continue;
    }

    if (
      lines[index].includes("|") &&
      index + 1 < lines.length &&
      isTableSeparator(lines[index + 1])
    ) {
      const tableLines: string[] = [lines[index], lines[index + 1]];
      const rows: string[][] = [splitTableRow(lines[index])];
      const separatorCells = splitTableRow(lines[index + 1]);
      index += 2;

      while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
        tableLines.push(lines[index]);
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }

      const columnCount = rows[0].length;
      const validTable =
        separatorCells.length === columnCount &&
        rows.every((row) => row.length === columnCount);

      if (validTable) {
        blocks.push({ kind: "table", rows });
      } else {
        blocks.push(...tableLines.map((line) => ({ kind: "paragraph" as const, line })));
      }
      continue;
    }

    blocks.push({ kind: "paragraph", line: lines[index].trim() });
    index += 1;
  }

  return blocks;
}

function renderInline(
  text: string,
  knownPaths: ReadonlySet<string>,
  renderInternalLink: SafeMarkdownLinkRenderer,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenPattern = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > cursor) {
      nodes.push(text.slice(cursor, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(<strong key={`strong-${match.index}`}>{match[1]}</strong>);
    } else {
      const label = match[2];
      const href = match[3];
      const safePath =
        href.startsWith("/") &&
        !href.startsWith("//") &&
        !href.includes("\\") &&
        !href.includes("..") &&
        knownPaths.has(href)
          ? href
          : null;

      if (safePath) {
        nodes.push(
          <Fragment key={`link-${match.index}`}>
            {renderInternalLink({ href: safePath, label })}
          </Fragment>,
        );
      } else {
        // Keep rejected Markdown visible as text, but never emit an unverified anchor.
        nodes.push(`${label} (${href})`);
      }
    }

    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

export interface SafeMarkdownContentProps {
  source: string;
  knownPaths: ReadonlySet<string>;
  renderInternalLink: SafeMarkdownLinkRenderer;
}

export function SafeMarkdownContent({
  source,
  knownPaths,
  renderInternalLink,
}: SafeMarkdownContentProps) {
  const blocks = parseSafeMarkdownBlocks(source);

  return (
    <div className="space-y-3">
      {blocks.map((block, blockIndex) => {
        if (block.kind === "table") {
          const [header, ...bodyRows] = block.rows;
          return (
            <div key={`table-${blockIndex}`} className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {header.map((cell, cellIndex) => (
                      <th
                        key={`head-${cellIndex}`}
                        className="border border-border/60 bg-muted px-3 py-2 text-left font-semibold text-navy"
                      >
                        {renderInline(cell, knownPaths, renderInternalLink)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bodyRows.map((row, rowIndex) => (
                    <tr key={`row-${rowIndex}`}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`cell-${cellIndex}`}
                          className="border border-border/60 px-3 py-2 text-muted-foreground"
                        >
                          {renderInline(cell, knownPaths, renderInternalLink)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <p
            key={`paragraph-${blockIndex}`}
            className="text-muted-foreground leading-relaxed mb-3"
          >
            {renderInline(block.line, knownPaths, renderInternalLink)}
          </p>
        );
      })}
    </div>
  );
}
