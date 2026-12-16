import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("lists both phones", () => {
  assert.ok(html.includes("312 416 8764"));
  assert.ok(html.includes("312 374 4034"));
  assert.ok(html.includes('href="tel:+573124168764"'));
  assert.ok(html.includes('href="tel:+573123744034"'));
});

test("whatsapp link encoded", () => {
  assert.ok(
    html.includes(
      'href="https://wa.me/573124168764?text=Hola%20La%20Cava%2C%20quiero%20hacer%20un%20pedido."'
    )
  );
});

test("coverage lists four barrios", () => {
  for (const b of ["San Jorge", "Catumare", "La Rochela", "Montecarlo"]) {
    assert.ok(html.includes(b), b);
  }
});

test("legal copy present", () => {
  assert.ok(html.includes("Prohibida la venta de bebidas embriagantes a menores de edad."));
  assert.ok(html.includes("El exceso de alcohol es perjudicial para la salud."));
});

test("shows DOMICILIO GRATIS", () => {
  assert.ok(html.includes("DOMICILIO GRATIS"));
});

test("no lorem", () => {
  assert.ok(!/lorem ipsum/i.test(html));
});

test("has one h1, es-CO and viewport", () => {
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(html.includes('lang="es-CO"'));
  assert.ok(html.includes('name="viewport"'));
});

test("has required section ids", () => {
  for (const id of ["inicio", "cobertura", "catalogo", "catalogo-lista", "contacto"]) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
});
