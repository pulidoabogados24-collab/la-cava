const KEY = "lacava-edad-ok";

export function shouldShowNotice(storage) {
  try {
    return storage?.getItem(KEY) !== "1";
  } catch {
    return true;
  }
}

export function dismissNotice(storage) {
  try {
    storage?.setItem(KEY, "1");
  } catch {
    /* modo privado: el aviso volverá a salir, sin romper nada */
  }
}
