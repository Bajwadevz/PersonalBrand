import assert from "node:assert/strict";
import { test } from "node:test";
import { splitTables } from "../markdown-tables";
import { getAllPosts } from "../api";

test("pipe tables are split out of the post body with their header and rows", () => {
  const blocks = splitTables("Intro line.\n\n| Task | Plan |\n| --- | :---: |\n| [Invoices](/x) | **All** |\n| Quotes | Grow |\n\nAfter.");
  assert.equal(blocks.length, 3);
  assert.deepEqual(blocks[1], { kind: "table", head: ["Task", "Plan"], rows: [["[Invoices](/x)", "**All**"], ["Quotes", "Grow"]] });
  assert.equal(blocks[2].kind === "md" && blocks[2].text.trim(), "After.");
});

test("tables inside code fences and pipes without a separator row stay as markdown", () => {
  const blocks = splitTables("```\n| a | b |\n| --- | --- |\n```\n\n| not | a table |\nplain");
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0].kind, "md");
});

test("no post body keeps a raw pipe table after splitting", () => {
  for (const post of getAllPosts()) {
    for (const block of splitTables(post.content ?? "")) {
      if (block.kind !== "md") continue;
      const lines = block.text.split("\n");
      let fenced = false;
      lines.forEach((line, i) => {
        if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
        if (!fenced && /^\s*\|.*\|\s*$/.test(line) && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? "")) assert.fail(`${post.slug}: raw table at "${line.slice(0, 40)}"`);
      });
    }
  }
});
