(function () {
  const D = window.DATA, C = window.CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Marca en verde cualquier "COMPLETAR..." para que Guille lo encuentre rápido.
  const t = (s) => esc(s).replace(/COMPLETAR(?::[^.,;)<]*)?/g, (m) => `<span class="completar">${m}</span>`);

  $("frase").textContent = D.frase;
  $("fecha-redes").textContent = D.fechaRedes;

  // fotos (si hay archivo en data.js, se usan; si no, queda el dibujo)
  const pf = D.fotos.portada;
  if (pf) { const f = document.querySelector('[data-foto="portada"]'); f.style.backgroundImage = `url(${pf})`; f.classList.add("con-foto"); }
  if (D.fotos.portadaVideo) {
    const f = document.querySelector('[data-foto="portada"]');
    const v = document.createElement("video");
    v.src = D.fotos.portadaVideo; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute("aria-hidden", "true");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.removeAttribute("autoplay");
    f.prepend(v); f.classList.add("con-video");
  }
  $("fotos-jugador").innerHTML = D.fotos.jugador.map((s, i) => `<figure class="rev"><img src="${esc(s)}" alt="Guille Bassi jugando al pádel (${i + 1})" loading="lazy"></figure>`).join("");

  const card = (h, p) => `<div class="tarjeta rev"><h3>${esc(h)}</h3><p>${t(p)}</p></div>`;
  $("busca").innerHTML = D.busca.map(([h, p]) => card(h, p)).join("");
  $("pilares").innerHTML = D.pilares.map(([h, p]) => `<div class="rev"><b>${esc(h)}</b><p>${t(p)}</p></div>`).join("");
  $("ficha").innerHTML = D.jugador.map(([k, v]) => `<div class="rev"><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join("");
  $("ofrecemos").innerHTML = D.ofrecemos.map(([h, p]) => card(h, p)).join("");

  $("lista-equipo").innerHTML = D.equipo.map((e) => `
    <article class="tarjeta rev ${e.estado}">
      <span class="etiqueta ${e.estado}">${esc(D.estados[e.estado])}</span>
      <h3>${esc(e.nombre)}</h3><span class="rol">${esc(e.rol)}</span>
      <p>${t(e.texto)}</p>
      ${e.link ? `<a class="mas" href="${esc(e.link)}" ${e.link.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(e.linkTexto)} →</a>` : ""}
    </article>`).join("");

  $("paquetes").innerHTML = D.paquetes.map((p) => `
    <article class="tarjeta paq rev ${p.recomendado ? "rec" : ""}">
      ${p.recomendado ? '<span class="rec-tag">Recomendado para arrancar</span>' : ""}
      <span class="nivel">${esc(p.nivel)}</span><h3>${esc(p.nombre)}</h3>
      <h4>La marca aporta</h4><ul>${p.aporta.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      <h4>Nosotros damos</h4><ul>${p.damos.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
    </article>`).join("");
  $("reglas").innerHTML = D.reglasPaquetes.map((x) => `<li>${esc(x)}</li>`).join("");
  $("medimos").innerHTML = D.medimos.map((x) => `<li>${esc(x)}</li>`).join("");

  const F = D.fullspin;
  $("fs-estado").textContent = F.estado;
  $("fs-texto").textContent = F.texto;
  $("fs-embajador").innerHTML = F.embajador.map((x) => `<li>${esc(x)}</li>`).join("");
  $("fs-tienda").textContent = F.tienda + " " + F.prueba;
  $("fs-marcas").innerHTML = F.marcas.map((x) => `<li>${esc(x)}</li>`).join("");

  $("redes").innerHTML = D.redes.map((r) => `
    <a class="tarjeta rev" href="${esc(r.url)}" target="_blank" rel="noopener">
      <span class="etiqueta">${esc(r.red)}</span><h3>${esc(r.usuario)}</h3>
      <div class="dato">${r.datos.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      <p>al ${esc(D.fechaRedes)}</p>
    </a>`).join("");
  $("capturas").innerHTML = D.capturas.map((c) => `<figure class="rev"><img src="${esc(c.img)}" alt="${esc(c.texto)}" loading="lazy"><figcaption>${esc(c.texto)}</figcaption></figure>`).join("");
  $("videos").innerHTML = D.videos.map((v) => v.url
    ? `<a class="tarjeta rev" href="${esc(v.url)}" target="_blank" rel="noopener"><h3>${esc(v.titulo)}</h3><p>Ver video →</p></a>`
    : `<div class="tarjeta rev"><p>${t(v.titulo)}</p></div>`).join("");

  $("galeria").innerHTML = D.galeria.map((g) => `<figure class="rev"><div><img src="${esc(g.img)}" alt="${esc(g.marca + " " + g.nombre)}" loading="lazy"></div><figcaption><b>${esc(g.marca)}</b> ${esc(g.nombre)}</figcaption></figure>`).join("");

  const c = D.contacto;
  $("contacto").innerHTML = (c.whatsapp ? `WhatsApp: <a href="https://wa.me/${esc(c.whatsapp)}">${esc(c.whatsapp)}</a>` : t("WhatsApp: COMPLETAR")) +
    " · " + (c.mail ? esc(c.mail) : t("Mail para marcas: COMPLETAR"));

  // ---------- formularios ----------
  const claves = Object.keys(D.formularios);
  let actual = claves[0];
  const tabs = $("tabs"), form = $("formulario"), estado = $("estado-form");

  function dibujar() {
    const f = D.formularios[actual];
    tabs.innerHTML = claves.map((k) => `<button type="button" role="tab" data-k="${k}" aria-selected="${k === actual}">${esc(D.formularios[k].titulo)}</button>`).join("");
    form.innerHTML = `<p class="intro">${esc(f.bajada)}</p>` + f.campos.map(([id, rot, tipo, req, ops]) => {
      const r = req ? "required" : "";
      const campo = tipo === "textarea" ? `<textarea name="${id}" ${r}></textarea>`
        : tipo === "select" ? `<select name="${id}" ${r}><option value="">Elegí una opción</option>${ops.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`
        : `<input name="${id}" type="text" ${r} autocomplete="off">`;
      return `<label>${esc(rot)}${req ? " *" : ""}${campo}</label>`;
    }).join("") + `<input class="trampa" name="web" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="boton" type="submit">Enviar</button>`;
    estado.textContent = ""; estado.className = "estado-form";
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { actual = b.dataset.k; dibujar(); } });
  document.querySelectorAll("[data-form]").forEach((a) => a.addEventListener("click", () => { actual = a.dataset.form; dibujar(); }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.elements.web.value) return;               // trampa para robots
    const f = D.formularios[actual], datos = {};
    for (const [id, rot, , req] of f.campos) {
      const v = form.elements[id].value.trim();
      if (req && !v) { estado.className = "estado-form mal"; estado.textContent = `Falta completar: ${rot}.`; form.elements[id].focus(); return; }
      if (v) datos[rot] = v;
    }
    const btn = form.querySelector("button[type=submit]"); btn.disabled = true; estado.className = "estado-form"; estado.textContent = "Enviando…";
    try {
      if (C.SUPABASE_URL && C.SUPABASE_ANON_KEY) {
        const r = await fetch(C.SUPABASE_URL + "/rest/v1/formularios", {
          method: "POST",
          headers: { apikey: C.SUPABASE_ANON_KEY, Authorization: "Bearer " + C.SUPABASE_ANON_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
          body: JSON.stringify({ tipo: actual, datos })
        });
        if (!r.ok) throw new Error(r.status);
      } else if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
        // Publicada pero sin base conectada: no prometer algo que no llega.
        throw new Error("sin-base");
      } else {   // modo prueba (solo en la computadora de Guille): queda en este navegador
        const l = JSON.parse(localStorage.getItem("gb-formularios") || "[]");
        l.push({ id: Date.now(), creado: new Date().toISOString(), tipo: actual, estado: "nuevo", datos });
        localStorage.setItem("gb-formularios", JSON.stringify(l));
      }
      estado.className = "estado-form ok"; estado.textContent = "¡Gracias! Recibimos tu mensaje y te respondemos pronto.";
      dibujar(); estado.className = "estado-form ok"; estado.textContent = "¡Gracias! Recibimos tu mensaje y te respondemos pronto.";
    } catch (err) {
      btn.disabled = false; estado.className = "estado-form mal"; estado.textContent = err.message === "sin-base" ? "El formulario todavía no está habilitado. Escribinos por Instagram: @guille_bassi." : "No pudimos enviarlo. Probá de nuevo en un rato.";
    }
  });
  dibujar();

  // ---------- menú y aparición ----------
  const barra = document.querySelector(".barra");
  document.querySelector(".menu-btn").addEventListener("click", (e) => { const a = barra.classList.toggle("abierto"); e.currentTarget.setAttribute("aria-expanded", a); });
  $("menu").addEventListener("click", (e) => { if (e.target.tagName === "A") barra.classList.remove("abierto"); });
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("ya"); io.unobserve(x.target); } }), { threshold: .12 });
  document.querySelectorAll(".rev, .escena > .titulo, .escena > .bajada, .escena > .rotulo").forEach((el) => { el.classList.add("rev"); io.observe(el); });
})();
