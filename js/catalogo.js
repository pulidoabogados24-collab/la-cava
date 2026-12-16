const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

const EMPTY = '<li class="vacio">Próximamente</li>';

export function renderCatalog(items) {
  if (!Array.isArray(items) || items.length === 0) return EMPTY;
  const rows = items
    .filter((it) => it && typeof it.nombre === "string" && it.nombre.trim() !== "")
    .map((it) => {
      const precio = it.precio ? ` <span class="precio">${escapeHtml(it.precio)}</span>` : "";
      const desc = it.descripcion ? `<br><small>${escapeHtml(it.descripcion)}</small>` : "";
      return `<li><strong>${escapeHtml(it.nombre)}</strong>${precio}${desc}</li>`;
    });
  return rows.length ? rows.join("") : EMPTY;
}
