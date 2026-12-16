import { renderCatalog } from "./catalogo.js";

async function cargarCatalogo() {
  const lista = document.getElementById("catalogo-lista");
  if (!lista) return;
  let items = [];
  try {
    const res = await fetch("data/catalogo.json");
    if (res.ok) items = await res.json();
  } catch {
    items = [];
  }
  lista.innerHTML = renderCatalog(items);
}

cargarCatalogo();
