// IMPORTANTE: Este archivo se truncó durante la subida automática.
// Restaura el plugin.js completo (v2.0.2) desde el commit anterior
// 5dc0373dcec4f2fad62eb833d0360e16225e0caa o usa el archivo generado
// localmente. Mientras tanto, redirige a un mensaje claro.

export async function screen() {
  return {
    type: "Scaffold",
    appBar: { title: "Yuri Online" },
    body: {
      type: "Column",
      padding: 24,
      gap: 12,
      children: [
        { type: "Text", text: "Plugin en restauraci\u00f3n", style: "h3" },
        { type: "Text", text: "Actualiza el plugin en unos minutos. Si el error persiste, reinstala desde el repositorio.", color: "muted" },
      ],
    },
  };
}

export async function screenEvent() {
  return null;
}
