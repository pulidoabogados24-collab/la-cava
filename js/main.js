import { renderCatalog } from "./catalogo.js";
import { shouldShowNotice, dismissNotice } from "./edad.js";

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

function iniciarAviso() {
  const aviso = document.getElementById("aviso-edad");
  const ok = document.getElementById("aviso-edad-ok");
  if (!aviso || !ok) return;
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    storage = undefined;
  }
  aviso.hidden = !shouldShowNotice(storage);
  ok.addEventListener("click", () => {
    dismissNotice(storage);
    aviso.hidden = true;
  });
}

iniciarAviso();
cargarCatalogo();
