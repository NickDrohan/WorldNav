import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, safeHref } from "../src/ui/safeHtml.ts";

test("escapeHtml escapes HTML tags and quote characters", () => {
  assert.equal(
    escapeHtml(`<a href="x" title='y'>&</a>`),
    "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;",
  );
});

test("safeHref allows http/https and rejects javascript/data/invalid URLs", () => {
  assert.equal(safeHref("https://example.com/news?a=1&b=2"), "https://example.com/news?a=1&amp;b=2");
  assert.equal(safeHref("http://localhost:8080/ok"), "http://localhost:8080/ok");
  assert.equal(safeHref("javascript:alert(1)"), null);
  assert.equal(safeHref("  JaVaScRiPt:alert(1)"), null);
  assert.equal(safeHref("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(safeHref("not a url"), null);
  assert.equal(safeHref(""), null);
});
