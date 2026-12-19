import ReactMarkdown, { type Components } from "react-markdown";
import type { ReactNode } from "react";
import { splitTables } from "@/lib/markdown-tables";

/**
 * react-markdown without remark-gfm leaves pipe tables as raw text ("| Task | Plan |"), and the spec
 * allows no new packages. This splits a post body into prose and pipe-table blocks (outside code
 * fences), renders prose with ReactMarkdown and tables as real tables that stack as cards under 768px
 * (the shared `stack-table` rules in site-r2.css). Cells keep inline markdown: links, bold, code.
 */
const inlineComponents: Components = { p: ({ children }) => <>{children}</> };
const Cell = ({ text }: { text: string }) => <ReactMarkdown components={inlineComponents}>{text}</ReactMarkdown>;
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");

export default function PostMarkdown({ content, components }: { content: string; components: Components }): ReactNode {
  return <>{splitTables(content).map((block, b) => block.kind === "md"
    ? <ReactMarkdown key={b} components={components}>{block.text}</ReactMarkdown>
    : (
      <div key={b} className="ins-table not-prose">
        <table className="stack-table">
          <thead><tr>{block.head.map((h, c) => <th key={c} scope="col"><Cell text={h} /></th>)}</tr></thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>{row.map((cell, c) => c === 0
                ? <th key={c} scope="row"><Cell text={cell} /></th>
                : <td key={c} data-label={plain(block.head[c] ?? "")}><Cell text={cell} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    ))}</>;
}
