const BASE = "https://yuri-online.com";
const MAX_CAPS = 490;
const LIB_MAX = 144;

async function getHtml(path, timeoutMs) {
  const r = await kino.fetch(BASE + path, {
    headers: { Accept: "text/html", Referer: BASE + "/" },
    timeoutMs: timeoutMs || 20000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con Yuri Online. Inténtalo de nuevo.",
  });
  return r.text();
}

// NOTE: full file upload in progress - this is incomplete placeholder
export async function screen() {
  return { type: "Text", text: "Actualizando plugin..." };
}
export async function screenEvent() { return null; }
