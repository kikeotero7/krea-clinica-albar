/* ---------- Cabecera con borde al bajar ---------- */
const top_ = document.getElementById("top");
addEventListener("scroll", () => top_.classList.toggle("scrolled", scrollY > 10), { passive: true });

/* ---------- Pedir cita en 4 pasos ---------- */
(() => {
  const root = document.getElementById("bookMain");
  const MOTIVOS = [
    ["Revisión e higiene", "45 min"], ["Primera visita", "45 min · diagnóstico completo"],
    ["Ortodoncia invisible", "Valoración y escáner 3D"], ["Implantes", "Valoración con TAC"],
    ["Estética o blanqueamiento", "Valoración"], ["Niños", "30 min"],
    ["Dolor o urgencia", "Hoy mismo si hay hueco"], ["Otra consulta", "Cuéntanoslo después"],
  ];
  const SEDES = [["Nervión", "Calle de Ejemplo, 1"], ["Triana", "Calle de Ejemplo, 2"]];
  const DOCS = [["Sin preferencia", "La primera hora libre"], ["Dra. Elena Marín", "General y estética"], ["Dr. Javier Ruiz", "Implantes y cirugía"], ["Dra. Lucía Ortega", "Ortodoncia"]];
  const HORAS = ["09:00","09:45","10:30","11:15","12:00","12:45","16:30","17:15","18:00","18:45","19:30"];
  const st = { step: 0, motivo: null, sede: null, doc: 0, day: null, hora: null };
  const fmtLong = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" });
  // Tira de 14 días desde hoy; sábados y domingos, cerrado
  const days = []; { const d = new Date(); d.setHours(0,0,0,0); while (days.length < 14) { days.push(new Date(d)); d.setDate(d.getDate() + 1); } }
  const abierto = (d) => d.getDay() !== 0 && d.getDay() !== 6;
  const SELLO = ["DOM","LUN","MAR","MIÉ","JUE","VIE","SÁB"];
  const MES = new Intl.DateTimeFormat("es-ES", { month: "short" });
  const pasada = (di, h) => { const [hh, mm] = h.split(":"), t = new Date(days[di]); t.setHours(+hh, +mm, 0, 0); return t.getTime() <= Date.now(); };
  const busy = (di, h) => pasada(di, h) || ((di * 7 + HORAS.indexOf(h) * 3 + (st.sede || 0)) % 5) === 0;
  let aviso = null;
  const tira = () => days.map((d, i) => { const ok = abierto(d);
    return `<button type="button" class="day${ok ? "" : " cerrado"}" data-day="${i}" aria-pressed="${st.day === i}"${ok ? "" : ' aria-disabled="true"'} aria-label="${fmtLong.format(d)}${ok ? "" : ", cerrado"}"><i aria-hidden="true">${i === 0 ? "HOY" : i === 1 ? "MAÑANA" : SELLO[d.getDay()]}</i><b aria-hidden="true">${d.getDate()}</b><small aria-hidden="true">${ok ? MES.format(d).replace(".", "").toUpperCase() : "CERRADO"}</small></button>`; }).join("");
  const avisoHtml = () => { if (aviso == null) return ""; const N = []; for (let i = aviso + 1; i < days.length && N.length < 3; i++) if (abierto(days[i])) N.push(i);
    return `<div class="tav" role="status"><p>El <b>${fmtLong.format(days[aviso])}</b> la clínica está cerrada: abrimos de lunes a viernes.</p><p class="tav-s">Próximos días abiertos:</p><div class="tav-b">${N.map(i => `<button type="button" class="opt" data-day="${i}">${fmtLong.format(days[i]).replace(/^./, (c) => c.toUpperCase())}</button>`).join("")}</div></div>`; };
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const prog = () => `<div class="prog" aria-hidden="true">${[0,1,2,3].map(i => `<span class="${i <= st.step ? "on" : ""}"></span>`).join("")}</div>`;
  const nav = (next = "Continuar") => `<div class="book-nav">${st.step > 0 ? `<button class="btn btn-line" data-back>Atrás</button>` : "<span></span>"}<button class="btn btn-main" data-next>${next}</button></div><p class="book-err" role="alert"></p>`;
  const opt = (group, i, [t, s], on) => `<button type="button" class="opt" data-g="${group}" data-i="${i}" aria-pressed="${on}"><span><b>${t}</b><small>${s}</small></span></button>`;

  function render(focus = true) {
    let h = prog();
    if (st.step === 0) {
      h += `<h3 class="step-t">¿Qué necesitas?</h3><p class="step-s">Paso 1 de 4 · si no lo sabes, elige «Primera visita».</p>
        <div class="opts">${MOTIVOS.map((m, i) => opt("motivo", i, m, st.motivo === i)).join("")}</div>` + nav();
    } else if (st.step === 1) {
      h += `<h3 class="step-t">¿Dónde y con quién?</h3><p class="step-s">Paso 2 de 4</p>
        <p class="lbl-g">Sede</p><div class="opts">${SEDES.map((m, i) => opt("sede", i, m, st.sede === i)).join("")}</div>
        <p class="lbl-g">Profesional</p><div class="opts">${DOCS.map((m, i) => opt("doc", i, m, st.doc === i)).join("")}</div>` + nav();
    } else if (st.step === 2) {
      h += `<h3 class="step-t">Elige día y hora</h3><p class="step-s">Paso 3 de 4 · ${SEDES[st.sede][0]}</p>
        <div class="days" role="group" aria-label="Día">${tira()}</div>${avisoHtml()}
        <p class="lbl-g">${st.day == null ? "Elige un día para ver las horas" : "Horas libres el " + fmtLong.format(days[st.day])}</p>
        <div class="slots" role="group" aria-label="Hora">${st.day == null ? "" : HORAS.map(t => `<button type="button" class="slot" data-h="${t}" aria-pressed="${st.hora === t}" ${busy(st.day, t) ? "disabled aria-label='" + t + " ocupada'" : ""}>${t}</button>`).join("")}</div>` + nav();
    } else if (st.step === 3) {
      h += `<h3 class="step-t">Tus datos</h3><p class="step-s">Paso 4 de 4 · ${MOTIVOS[st.motivo][0]}, ${fmtLong.format(days[st.day])} a las ${st.hora}</p>
        <form id="bForm" novalidate><div class="fields">
          <label>Nombre y apellidos<input name="n" autocomplete="name" required></label>
          <label>Teléfono móvil<input name="t" type="tel" autocomplete="tel" inputmode="tel" required></label>
          <label class="full">Correo (opcional)<input name="e" type="email" autocomplete="email"></label>
        </div>
        <div class="checks">
          <label><input type="checkbox" name="priv" required> <span>He leído la <a href="legal.html#privacidad" target="_blank" rel="noopener">política de privacidad</a> (v1.0) y acepto que la clínica use mis datos para gestionar esta cita. <span class="req">Obligatoria</span></span></label>
          <label><input type="checkbox" name="salud" required> <span>Doy mi consentimiento expreso para que la clínica trate el motivo de mi cita, que es un dato de salud. <span class="req">Obligatoria</span></span></label>
          <label class="tg"><span>Quiero recibir la confirmación y el recordatorio por WhatsApp.</span><input type="checkbox" name="wa" role="switch"></label>
          <label><input type="checkbox" name="com"> <span>Quiero recibir novedades y promociones de la clínica. Puedo darme de baja cuando quiera.</span></label>
          <p class="checks-note">Si pides cita para un menor de 14 años, debes ser su madre, padre o tutor. Puedes retirar cada consentimiento cuando quieras escribiendo a la clínica.</p>
        </div></form>` + nav("Confirmar cita") + `
        <p class="rgpd"><b>Protección de datos.</b> Responsable: <i>Clínica Albar, S.L. (ejemplo)</i>. Finalidad: gestionar tu cita y, si lo marcas, avisarte por WhatsApp y enviarte novedades. Legitimación: tu consentimiento. Destinatarios: nadie, salvo obligación legal. Derechos: acceder, corregir, borrar y los demás que te da la ley, escribiendo a la clínica. Más información en la <a href="legal.html#privacidad" target="_blank" rel="noopener">política de privacidad</a>.</p>`;
    } else {
      const code = "ALB-" + Math.random().toString(36).slice(2, 6).toUpperCase();
      const d = days[st.day], [hh, mm] = st.hora.split(":");
      const start = new Date(d); start.setHours(+hh, +mm);
      const end = new Date(start.getTime() + 45 * 60000);
      const ics = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const file = "data:text/calendar;charset=utf-8," + encodeURIComponent(`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Clinica Albar//ES\nBEGIN:VEVENT\nUID:${code}@albar\nDTSTAMP:${ics(new Date())}\nDTSTART:${ics(start)}\nDTEND:${ics(end)}\nSUMMARY:Cita en Clínica Albar (${MOTIVOS[st.motivo][0]})\nLOCATION:${SEDES[st.sede][1]}, Sevilla\nEND:VEVENT\nEND:VCALENDAR`);
      h = `<div class="done"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>
        <h3 class="step-t">Tu cita está reservada</h3><p class="step-s" style="margin:0">Guarda este código para cambiarla o anularla.</p>
        <div class="code">${code}</div>
        <dl class="summary"><dt>Motivo</dt><dd>${MOTIVOS[st.motivo][0]}</dd><dt>Cuándo</dt><dd>${fmtLong.format(d)}, ${st.hora}</dd><dt>Dónde</dt><dd>${SEDES[st.sede][0]} · ${SEDES[st.sede][1]}</dd><dt>Con</dt><dd>${DOCS[st.doc][0]}</dd><dt>A nombre de</dt><dd>${esc(st.nombre)}</dd></dl>
        <div class="done-btns"><a class="btn btn-main" href="${file}" download="cita-clinica-albar.ics">Añadir a mi calendario</a><a class="btn btn-line" href="https://wa.me/34600000000?text=${encodeURIComponent("Hola, tengo la cita " + code)}" rel="noopener">Escribir por WhatsApp</a></div>
        <p class="step-s" style="margin-top:18px">Consentimientos: ${st.consent.docs.join(" · ")} · ${new Intl.DateTimeFormat("es-ES", { dateStyle: "short", timeStyle: "short" }).format(st.consent.fecha)}.<br>Demostración: no se ha guardado ni enviado nada.</p></div>`;
    }
    root.innerHTML = h;
    if (focus) { const t = root.querySelector(".step-t"); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  }
  const err = (m) => { const e = root.querySelector(".book-err"); if (e) e.textContent = m; };
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.g) { st[b.dataset.g] = +b.dataset.i; if (b.dataset.g === "sede") { st.hora = null; } render(false); root.querySelector(`[data-g="${b.dataset.g}"][data-i="${b.dataset.i}"]`).focus(); return; }
    if (b.dataset.day) { const i = +b.dataset.day;
      if (!abierto(days[i])) { // si la tira se acaba, se alarga lo justo para ofrecer 3 días abiertos
        while (days.slice(i + 1).filter(abierto).length < 3) { const d = new Date(days[days.length - 1]); d.setDate(d.getDate() + 1); days.push(d); }
        aviso = i; render(false); root.querySelector(".tav .opt")?.focus(); return; }
      aviso = null; st.day = i; st.hora = null; render(false); const s = root.querySelector(`.day[data-day="${i}"]`); s.scrollIntoView({ block: "nearest", inline: "nearest" }); s.focus({ preventScroll: true }); return; }
    if (b.dataset.h) { st.hora = b.dataset.h; root.querySelectorAll(".slot").forEach(s => s.setAttribute("aria-pressed", s === b)); return; }
    if ("back" in b.dataset) { aviso = null; st.step--; render(); return; }
    if ("next" in b.dataset) {
      if (st.step >= 2 && st.hora && pasada(st.day, st.hora)) { st.hora = null; st.step = 2; render(); return err("Esa hora ya ha pasado. Elige otra."); }
      if (st.step === 0 && st.motivo == null) return err("Elige un motivo para seguir.");
      if (st.step === 1 && st.sede == null) return err("Elige una sede.");
      if (st.step === 2 && (st.day == null || !st.hora)) return err("Elige un día y una hora.");
      if (st.step === 3) {
        const f = document.getElementById("bForm");
        const n = f.n.value.trim(), t = f.t.value.replace(/\s/g, "");
        if (n.length < 3) return err("Escribe tu nombre y apellidos.");
        if (!/^(\+34)?[6-9]\d{8}$/.test(t)) return err("Escribe un teléfono válido de 9 cifras.");
        if (f.e.value && !f.e.checkValidity()) return err("Revisa el correo.");
        if (!f.priv.checked) return err("Para reservar tienes que aceptar la política de privacidad.");
        if (!f.salud.checked) return err("Para reservar necesitamos tu consentimiento para tratar el motivo de la cita.");
        st.nombre = n;
        // Registro del consentimiento (en la versión real se guarda en el servidor; aquí solo se muestra)
        st.consent = { fecha: new Date(), docs: ["Privacidad v1.0", "Datos de salud v1.0"].concat(f.wa.checked ? ["WhatsApp"] : [], f.com.checked ? ["Comunicaciones"] : []) };
      }
      aviso = null; st.step++; render();
    }
  });
  render(false);
  // Desde un tratamiento: «Pedir cita para…» deja el motivo elegido y salta al paso 2
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-motivo]"); if (!a) return;
    st.motivo = +a.dataset.motivo; st.step = 1; render(false);
  });
})();

/* ---------- Comprobar seguro (demo) ---------- */
document.getElementById("insForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = document.getElementById("ins").value.trim();
  document.getElementById("insOut").textContent = v ? `Gracias. Comprobamos «${v}» y te lo confirmamos hoy mismo por WhatsApp o teléfono.` : "Escribe el nombre de tu seguro.";
});

/* ---------- Asistente (demo con respuestas fijas) ---------- */
(() => {
  const fab = document.getElementById("chatFab"), box = document.getElementById("chat"), log = document.getElementById("chatLog"), q = document.getElementById("chatQ");
  const R = {
    "Horarios": "Nervión: de lunes a jueves de 9:00 a 20:30 y viernes de 9:00 a 15:00. Triana: de lunes a viernes de 9:30 a 14:00 y de 16:30 a 20:30.",
    "Precios": "La primera visita con diagnóstico cuesta 40 €, la higiene 60 € y el blanqueamiento en clínica 290 €. Ortodoncia, implantes y estética llevan presupuesto cerrado por escrito tras el diagnóstico. Puedes ver la tabla completa en «Precios».",
    "Pedir cita": "Puedes reservar en un minuto en el formulario de cita. ¿Te llevo allí?",
    "Tengo dolor": "Lo siento. Llámanos al 954 000 000: reservamos huecos cada día para urgencias. Si hay mucha hinchazón o fiebre, acude a urgencias de tu centro de salud.",
    "Hablar con una persona": "Claro. Llámanos al 954 000 000 o escríbenos por WhatsApp y te atiende alguien del equipo.",
  };
  const add = (t, who) => { const m = document.createElement("div"); m.className = "msg " + who; m.textContent = t; log.appendChild(m); log.scrollTop = log.scrollHeight; };
  const answer = (k) => {
    add(k, "me");
    setTimeout(() => {
      add(R[k] || "Puedo ayudarte con horarios, precios, citas o urgencias. Para cualquier otra duda, te paso con una persona del equipo.", "bot");
      if (k === "Pedir cita") { close(); location.hash = "#cita"; }
    }, 450);
  };
  q.innerHTML = Object.keys(R).map(k => `<button type="button">${k}</button>`).join("");
  q.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) answer(b.textContent); });
  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault(); const i = document.getElementById("chatIn"); const v = i.value.trim(); if (!v) return; i.value = "";
    const k = /hora|abr/i.test(v) ? "Horarios" : /precio|cuesta|cuánto|cuanto/i.test(v) ? "Precios" : /cita|reserv/i.test(v) ? "Pedir cita" : /duele|dolor|urgen/i.test(v) ? "Tengo dolor" : /persona|humano|llamar/i.test(v) ? "Hablar con una persona" : null;
    add(v, "me"); setTimeout(() => add(k ? R[k] : R["_"] || "Puedo ayudarte con horarios, precios, citas o urgencias. Para lo demás, te paso con una persona del equipo.", "bot"), 450);
  });
  const tip = document.getElementById("chatTip");
  document.getElementById("chatTipOpen").addEventListener("click", () => open());
  document.getElementById("chatTipX").addEventListener("click", () => { tip.hidden = true; fab.focus(); });
  const open = () => { tip.hidden = true; box.hidden = false; fab.setAttribute("aria-expanded", "true"); if (!log.children.length) add("Hola, soy el asistente automático de Clínica Albar: no soy una persona. ¿En qué te ayudo? Por favor, no escribas aquí datos de salud.", "bot"); document.getElementById("chatIn").focus(); };
  const close = () => { box.hidden = true; fab.setAttribute("aria-expanded", "false"); };
  fab.addEventListener("click", () => box.hidden ? open() : close());
  document.getElementById("chatClose").addEventListener("click", () => { close(); fab.focus(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) { close(); fab.focus(); } });
})();

/* ---------- Vídeo del recorrido ---------- */
(() => {
  const v = document.getElementById("tourVid"), b = document.getElementById("tourPlay");
  if (!v) return;
  const txt = b.querySelector(".tv-txt");
  // La portada del vídeo se carga al acercarse, para no competir con la foto de arriba
  const setPoster = () => { if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster; };
  if ("IntersectionObserver" in window) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { setPoster(); o.disconnect(); } }, { rootMargin: "800px" }).observe(v); else setPoster();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let userPaused = false;
  const sync = () => { const on = !v.paused; b.setAttribute("aria-pressed", on); txt.textContent = on ? "Pausar" : "Ver recorrido"; };
  const play = () => { v.preload = "auto"; const p = v.play(); if (p) p.catch(() => {}); };
  v.addEventListener("play", sync); v.addEventListener("pause", sync);
  b.addEventListener("click", () => { if (v.paused) { userPaused = false; play(); } else { userPaused = true; v.pause(); } });
  if (!reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !big.open) { if (!userPaused) play(); } else v.pause(); }, { threshold: .45 }).observe(v);
  }
  // En grande: al tocar el vídeo (o «En grande») se abre entero, desde el principio y con sus controles
  const big = document.getElementById("tourBig"), bv = document.getElementById("tourBigVid"), bigBtn = document.getElementById("tourBigBtn");
  const openBig = () => {
    if (!big || typeof big.showModal !== "function") { window.open("assets/video/recorrido-clinica-albar.mp4", "_blank", "noopener"); return; }
    v.pause(); big.showModal(); bv.preload = "auto"; bv.currentTime = 0;
    const p = bv.play(); if (p) p.catch(() => {});
    document.getElementById("tourBigX").focus();
  };
  v.addEventListener("click", openBig);
  bigBtn.addEventListener("click", openBig);
  document.getElementById("tourBigX").addEventListener("click", () => big.close());
  big.addEventListener("click", (e) => { if (e.target === big) big.close(); });
  big.addEventListener("close", () => { bv.pause(); bigBtn.focus(); });
})();

/* ---------- Movimiento (GSAP + Lenis) ---------- */
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  let lenis = null;
  gsap.ticker.add((t) => lenis && lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.fonts.ready.then(() => {
    const mm = gsap.matchMedia();
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" }, (ctx) => {
      const { motion, desktop } = ctx.conditions;
      if (!motion) return;
      // 07 · Desplazamiento suave
      lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 } });
      lenis.on("scroll", ScrollTrigger.update);
      // Portada: entrada al cargar (sin ScrollTrigger)
      gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 1.1, ease: "power2.out", stagger: 0.1, delay: 0.1 });
      gsap.from(".hero-pic", { clipPath: "inset(12% 8% 12% 8% round 40px)", duration: 1.5, ease: "expo.out", delay: 0.15 });
      gsap.from(".hero-pic img", { scale: 1.15, duration: 1.8, ease: "expo.out", delay: 0.15 });
      gsap.from(".hero-note", { y: 20, opacity: 0, duration: 0.9, ease: "power2.out", delay: 0.9 });
      // 05 · Aparición de secciones (personalidad A)
      gsap.set(".reveal", { y: 24, opacity: 0 });
      ScrollTrigger.batch(".reveal", { start: "top 88%", once: true,
        onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 1.2, ease: "power2.out", stagger: 0.1 }) });
      // 08 · Texto que se ilumina palabra a palabra
      const words = SplitText.create(".light-words", { type: "words", aria: "none" }); // el texto sigue legible para lectores de pantalla
      gsap.fromTo(words.words, { opacity: 0.68 }, { opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: ".light-words", start: "top 80%", end: "bottom 45%", scrub: true } });
      // 02 · Foto que crece hasta llenar la pantalla (efecto estrella)
      gsap.timeline({ scrollTrigger: { trigger: ".grow", start: "top top", end: desktop ? "+=110%" : "+=60%", scrub: true, pin: true } })
        .fromTo(".grow-frame", { clipPath: "inset(24% 28% 24% 28% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .fromTo(".grow-frame img", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
        .fromTo(".grow-copy", { scale: 0.9 }, { scale: 1, ease: "none" }, 0)
        .to({}, { duration: 0.25 });
      // 11 · Contadores
      const fmt = new Intl.NumberFormat("es-ES", { useGrouping: "always" });
      gsap.utils.toArray(".count").forEach((el) => {
        const o = { v: 0 }, to = +el.dataset.to; el.textContent = "0";
        gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = fmt.format(Math.round(o.v)); } });
        ctx.add(() => () => { el.textContent = fmt.format(to); });
      });
      return () => { lenis.destroy(); lenis = null; };
    });
  });
}
