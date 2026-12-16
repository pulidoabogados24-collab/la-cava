import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("title mentions Villavicencio", () => {
  const m = html.match(/<title>([^<]*)<\/title>/);
  assert.ok(m && m[1].includes("Villavicencio"));
});

test("has meta description, og:title and canonical", () => {
  assert.ok(/<meta name="description" content="[^"]{40,}"/.test(html));
  assert.ok(html.includes('property="og:title"'));
  assert.ok(/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html));
});

test("json-ld is valid LiquorStore without invented fields", () => {
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(m, "json-ld block missing");
  const data = JSON.parse(m[1]);
  assert.equal(data["@type"], "LiquorStore");
  assert.ok(data.telephone);
  const areas = JSON.stringify(data.areaServed);
  for (const b of ["San Jorge", "Catumare", "La Rochela", "Montecarlo"]) assert.ok(areas.includes(b), b);
  for (const k of ["address", "openingHours", "openingHoursSpecification", "aggregateRating", "review"]) {
    assert.ok(!(k in data), `must not invent ${k}`);
  }
});

test("age notice markup exists and is not a blocking dialog", () => {
  assert.ok(html.includes('id="aviso-edad"'));
  assert.ok(html.includes("mayores de 18 años"));
  assert.ok(!html.includes("<dialog"));
});

test("robots.txt allows all and points to sitemap", () => {
  const r = readFileSync(new URL("../robots.txt", import.meta.url), "utf8");
  assert.ok(/User-agent: \*/.test(r) && /Allow: \//.test(r) && /Sitemap: https?:\/\//.test(r));
});

test("sitemap lists the canonical url", () => {
  const s = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  assert.ok(s.includes(`<loc>${canon}</loc>`));
});
