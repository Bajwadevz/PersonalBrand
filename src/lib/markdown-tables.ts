/**
 * Splits a markdown body into prose blocks and GitHub-style pipe tables (outside code fences).
 * react-markdown without remark-gfm prints pipe tables as raw text, and no new package may be added,
 * so PostMarkdown renders the table blocks itself.
 */
export type MarkdownBlock = { kind: "md"; text: string } | { kind: "table"; head: string[]; rows: string[][] };

const SEPARATOR = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;
const isRow = (line: string) => /^\s*\|.*\|\s*$/.test(line);
const cells = (line: string) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(cell => cell.trim().replace(/\\\|/g, "|"));

export function splitTables(content: string): MarkdownBlock[] {
  const lines = content.split("\n");
  const blocks: MarkdownBlock[] = [];
  let buffer: string[] = [];
  let fenced = false;
  const flush = () => { if (buffer.length) { blocks.push({ kind: "md", text: buffer.join("\n") }); buffer = []; } };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && isRow(line) && i + 1 < lines.length && SEPARATOR.test(lines[i + 1])) {
      const head = cells(line);
      const rows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && isRow(lines[j])) { rows.push(cells(lines[j])); j++; }
      flush();
      blocks.push({ kind: "table", head, rows });
      i = j - 1;
      continue;
    }
    buffer.push(line);
  }
  flush();
  return blocks;
}
