import { test } from "node:test";
import assert from "node:assert/strict";
import { renderCatalog } from "../js/catalogo.js";

test("empty array shows Próximamente", () => {
  assert.ok(renderCatalog([]).includes("Próximamente"));
});

test("undefined shows Próximamente", () => {
  assert.ok(renderCatalog(undefined).includes("Próximamente"));
});

test("escapes html in item names", () => {
  const out = renderCatalog([{ nombre: "<script>alert(1)</script>" }]);
  assert.ok(out.includes("&lt;script&gt;"));
  assert.ok(!out.includes("<script"));
});

test("escapes quotes in descripcion", () => {
  const out = renderCatalog([{ nombre: "A", descripcion: 'x" onload="y' }]);
  assert.ok(out.includes("&quot;"));
  assert.ok(!out.includes('" onload="'));
});

test("shows precio when present and never undefined", () => {
  const withPrice = renderCatalog([{ nombre: "Club", precio: "$5.000" }]);
  assert.ok(withPrice.includes("$5.000"));
  const without = renderCatalog([{ nombre: "Club" }]);
  assert.ok(!without.includes("undefined"));
  assert.ok(!without.includes('class="precio"'));
});
