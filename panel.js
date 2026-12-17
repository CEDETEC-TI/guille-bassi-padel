(function () {
  const C = window.CONFIG || {}, D = window.DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const conectado = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase);
  const sb = conectado ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY) : null;
  const titulos = Object.fromEntries(Object.entries(D.formularios).map(([k, v]) => [k, v.titulo]));
  let filas = [], fTipo = "todos", fEstado = "todos";

  // ---- acceso a los datos (base real, o modo prueba en el navegador) ----
  const local = () => JSON.parse(localStorage.getItem("gb-formularios") || "[]");
  async function cargar() {
    if (!conectado) { filas = local().sort((a, b) => b.id - a.id); return; }
    const { data, error } = await sb.from("formularios").select("*").order("creado", { ascending: false });
    if (error) { alert("No se pudieron cargar los formularios."); return; }
    filas = data;
  }
  async function cambiarEstado(id, estado) {
    if (!conectado) { const l = local(); l.find((x) => x.id == id).estado = estado; localStorage.setItem("gb-formularios", JSON.stringify(l)); }
    else await sb.from("formularios").update({ estado }).eq("id", id);
    await cargar(); dibujar();
  }

  // ---- pantalla ----
  function dibujar() {
    const vis = filas.filter((f) => (fTipo === "todos" || f.tipo === fTipo) && (fEstado === "todos" || f.estado === fEstado));
    const nuevos = filas.filter((f) => f.estado === "nuevo").length;
    $("cuenta").textContent = `${vis.length} formulario${vis.length === 1 ? "" : "s"} · ${nuevos} nuevo${nuevos === 1 ? "" : "s"}`;
    const btn = (g, v, n) => `<button data-g="${g}" data-v="${v}" aria-pressed="${(g === "t" ? fTipo : fEstado) === v}">${n}</button>`;
    $("filtros").innerHTML = btn("t", "todos", "Todos") + Object.entries(titulos).map(([k, n]) => btn("t", k, n)).join("") +
      '<span style="width:14px"></span>' + btn("e", "todos", "Cualquier estado") + ["nuevo", "visto", "respondido"].map((e) => btn("e", e, e[0].toUpperCase() + e.slice(1))).join("");
    $("lista").innerHTML = vis.length ? vis.map((f) => `
      <article class="item ${f.estado}">
        <div class="cab"><span class="etiqueta ${f.estado === "nuevo" ? "acompana" : ""}">${esc(f.estado)}</span><b>${esc(titulos[f.tipo] || f.tipo)}</b>
          <time>${new Date(f.creado).toLocaleString("es-AR")}</time></div>
        <dl>${Object.entries(f.datos).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <div class="acciones">${["nuevo", "visto", "respondido"].filter((e) => e !== f.estado).map((e) => `<button data-id="${f.id}" data-e="${e}">Marcar ${e}</button>`).join("")}</div>
      </article>`).join("") : '<p class="bajada">Todavía no hay formularios acá.</p>';
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.g === "t") { fTipo = b.dataset.v; dibujar(); }
    else if (b.dataset.g === "e") { fEstado = b.dataset.v; dibujar(); }
    else if (b.dataset.id) cambiarEstado(b.dataset.id, b.dataset.e);
  });

  $("csv").addEventListener("click", () => {
    const cols = [...new Set(filas.flatMap((f) => Object.keys(f.datos)))];
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [["Fecha", "Tipo", "Estado", ...cols].map(q).join(";")]
      .concat(filas.map((f) => [new Date(f.creado).toLocaleString("es-AR"), titulos[f.tipo] || f.tipo, f.estado, ...cols.map((c) => f.datos[c])].map(q).join(";"))).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "formularios-guille-bassi.csv"; a.click();
  });

  async function mostrarPanel() {
    $("vista-login").hidden = true; $("vista-panel").hidden = false; $("aviso-prueba").hidden = conectado;
    await cargar(); dibujar();
  }

  // ---- ingreso ----
  if (!conectado) {
    // Modo prueba: sin base conectada no hay contraseña posible; solo sirve para ver cómo queda.
    mostrarPanel(); $("salir").hidden = true;
  } else {
    sb.auth.getSession().then(({ data }) => { if (data.session) mostrarPanel(); else $("vista-login").hidden = false; });
    $("login").addEventListener("submit", async (e) => {
      e.preventDefault(); const m = $("msg-login"); m.className = "estado-form"; m.textContent = "Ingresando…";
      const { error } = await sb.auth.signInWithPassword({ email: e.target.mail.value.trim(), password: e.target.clave.value });
      if (error) { m.className = "estado-form mal"; m.textContent = "Mail o contraseña incorrectos."; return; }
      mostrarPanel();
    });
    $("salir").addEventListener("click", async () => { await sb.auth.signOut(); location.reload(); });
  }
})();
