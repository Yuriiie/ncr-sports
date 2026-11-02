(() => {
  "use strict";

  /* =====================================================
     CONFIGURAÇÃO: preencha para o formulário enviar de verdade
     ===================================================== */
  const CONFIG = {
    whatsapp: "", // só números, com DDI e DDD. Ex.: "5548999999999"
    email: ""     // Ex.: "contato@seudominio.com"
  };

  /* =====================================================
     DADOS DE EXEMPLO: troque pelos dados reais do time
     ===================================================== */
  const SEASONS = {
    2023: {
      nome: "O começo",
      resumo: "Reunimos o primeiro squad, definimos nossa estratégia e estreámos nas quedas competitivas.",
      marco: "Primeira queda oficial",
      rec: [5, 2, 3],
      jogos: [["12/03", "Adversário A", "2 – 1", "V"], ["26/03", "Adversário B", "1 – 1", "E"], ["09/04", "Adversário C", "0 – 2", "D"], ["23/04", "Adversário D", "3 – 0", "V"]]
    },
    2024: {
      nome: "Primeiro título",
      resumo: "Uma campanha de muita regularidade, comunicação firme e o primeiro troféu na vitrine.",
      marco: "Melhor campanha da temporada",
      rec: [11, 3, 2],
      jogos: [["10/03", "Adversário E", "4 – 0", "V"], ["24/03", "Adversário F", "2 – 2", "E"], ["14/04", "Adversário G", "1 – 0", "V"], ["05/05", "Adversário H", "1 – 2", "D"]]
    },
    2025: {
      nome: "Expansão",
      resumo: "Squad maior, novas competições e a consolidação da identidade competitiva da NCR.",
      marco: "Elenco ampliado",
      rec: [14, 4, 4],
      jogos: [["09/03", "Adversário I", "3 – 2", "V"], ["23/03", "Adversário J", "0 – 0", "E"], ["13/04", "Adversário K", "2 – 3", "D"], ["27/04", "Adversário L", "2 – 0", "V"]]
    },
    2026: {
      nome: "Temporada atual",
      resumo: "Consistência como palavra de ordem. O squad chega mais maduro e em busca de novos títulos.",
      marco: "Melhor início da nossa história",
      rec: [9, 2, 1],
      jogos: [["11/10", "Adversário M", "3 – 1", "V"], ["04/10", "Adversário N", "2 – 2", "E"], ["27/09", "Adversário O", "1 – 0", "V"], ["20/09", "Adversário P", "0 – 1", "D"]]
    }
  };

  const BIO = {
    "IGL / Capitão": "Texto de exemplo. Conte aqui a trajetória, a função e o momento deste IGL no squad.",
    "Fragger": "Texto de exemplo. Conte aqui a trajetória, a função e o momento deste fragger no squad.",
    "Suporte": "Texto de exemplo. Conte aqui a trajetória, a função e o momento deste suporte no squad.",
    "Rusher": "Texto de exemplo. Conte aqui a trajetória, a função e o momento deste rusher no squad.",
    "Comissão": "Texto de exemplo. Conte aqui a trajetória e o papel da comissão técnica na NCR."
  };

  const PLAYERS = [
    [1, "NCR IGL", "IGL / Capitão", 2023], [12, "NCR Player 12", "IGL / Capitão", 2025],
    [2, "NCR Fragger 02", "Fragger", 2023], [3, "NCR Fragger 03", "Fragger", 2024], [4, "NCR Fragger 04", "Fragger", 2023], [6, "NCR Fragger 06", "Fragger", 2025],
    [5, "NCR Suporte 05", "Suporte", 2024], [8, "NCR Suporte 08", "Suporte", 2023], [10, "NCR Suporte 10", "Suporte", 2023], [15, "NCR Suporte 15", "Suporte", 2026],
    [7, "NCR Rusher 07", "Rusher", 2023], [9, "NCR Rusher 09", "Rusher", 2024], [11, "NCR Rusher 11", "Rusher", 2025],
    [0, "Comissão Técnica", "Comissão", 2023]
  ].map(([num, nome, pos, desde]) => ({ num, nome, pos, desde, bio: BIO[pos] }));

  /* ===================================================== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Roteador por abas (#home, #estatuto...) ---------- */
  const TITLES = { home: "Home", estatuto: "Estatuto", historia: "História", vestiario: "Vestiário", redes: "Visite nossas redes" };
  const main = $("#conteudo");
  const curtain = $("#curtain");
  const header = $("#header");
  let current = null;
  let swapTimer = 0;
  let endTimer = 0;

  const routeId = () => {
    const id = location.hash.replace("#", "");
    return TITLES[id] ? id : (current || "home");
  };

  function showPage(id) {
    $$(".page").forEach((p) => { p.hidden = p.dataset.page !== id; });
    $$("[data-nav]").forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = (id === "home" ? "" : TITLES[id] + " | ") + "NCR Sports";
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    current = id;
    document.body.dataset.page = id;
    setMenu(false);
    updateStoryProgress();
  }

  function navigate() {
    const id = routeId();
    if (id === current) { setMenu(false); return; }
    if (current === null || reduce) { showPage(id); return; }
    clearTimeout(swapTimer); clearTimeout(endTimer);
    curtain.classList.remove("is-on");
    void curtain.offsetWidth;
    curtain.classList.add("is-on");
    swapTimer = setTimeout(() => showPage(routeId()), 380);
    endTimer = setTimeout(() => curtain.classList.remove("is-on"), 900);
  }
  window.addEventListener("hashchange", navigate);

  /* ---------- Menu mobile e cabeçalho ---------- */
  const menuBtn = $("#menuBtn");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
  }
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (innerWidth > 860) setMenu(false); });
  $("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href").replace("#", "") === current) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  const onScroll = () => {
    header.classList.toggle("is-scrolled", scrollY > 10);
    updateStoryProgress();
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Revelar ao rolar e contadores ---------- */
  function tweenNumber(el, to, suffix = "", dur = 1300) {
    if (reduce) { el.textContent = to + suffix; return; }
    let t0 = null;
    const step = (ts) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const seasonList = Object.values(SEASONS);
  const totalGames = seasonList.reduce((s, x) => s + x.rec[0] + x.rec[1] + x.rec[2], 0);
  const totalWins = seasonList.reduce((s, x) => s + x.rec[0], 0);
  if ($("#statGames")) $("#statGames").dataset.count = totalGames;
  if ($("#statWins")) $("#statWins").dataset.count = totalWins;

  if ("IntersectionObserver" in window) {
    const seen = new Map();
    $$(".reveal").forEach((el) => {
      const i = seen.get(el.parentElement) || 0;
      seen.set(el.parentElement, i + 1);
      el.style.setProperty("--d", Math.min(i, 5) * 80 + "ms");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));

    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        tweenNumber(en.target, +en.target.dataset.count, en.target.dataset.suffix || "");
        co.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((el) => co.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    $$("[data-count]").forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ""); });
  }

  /* ---------- Efeitos de ponteiro: brilho no hero e inclinação dos cards ---------- */
  if (finePointer && !reduce) {
    const hero = $("#hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", e.clientX - r.left + "px");
      hero.style.setProperty("--my", e.clientY - r.top + "px");
    });
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- Contagem regressiva do próximo jogo (todo sábado, 20h) ---------- */
  function nextMatchDate() {
    const now = new Date();
    const d = new Date(now);
    d.setHours(20, 0, 0, 0);
    d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
    if (d <= now) d.setDate(d.getDate() + 7);
    return d;
  }
  let target = nextMatchDate();
  const when = target.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
  const nextWhenEl = $("#nextWhen");
  if (nextWhenEl) nextWhenEl.textContent = when.charAt(0).toUpperCase() + when.slice(1) + " • 20h";
  function setText(id, v) { const el = $(id); if (el) el.textContent = v; }
  function tick() {
    let diff = target - new Date();
    if (diff <= 0) { target = nextMatchDate(); diff = target - new Date(); }
    const s = Math.floor(diff / 1000);
    setText("#cdDias", pad(Math.floor(s / 86400)));
    setText("#cdHoras", pad(Math.floor((s % 86400) / 3600)));
    setText("#cdMin", pad(Math.floor((s % 3600) / 60)));
    setText("#cdSeg", pad(s % 60));
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Trajetória ---------- */
  const seasonChips = $("#seasonChips");
  if (seasonChips) {
  const years = Object.keys(SEASONS);
  let season = years[years.length - 1];
  let resFilter = "all";
  const RES_LABEL = { V: "Booyah", E: "Top 5", D: "Fora do Top 5" };

  years.forEach((y) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip-btn"; b.dataset.year = y; b.textContent = y;
    b.setAttribute("aria-pressed", "false");
    seasonChips.appendChild(b);
  });

  function setNum(el, v) {
    if (reduce) el.textContent = v;
    else tweenNumber(el, v, "", 700);
  }

  function renderResults() {
    const list = $("#resultList");
    list.textContent = "";
    const items = SEASONS[season].jogos.filter((j) => resFilter === "all" || j[3] === resFilter);
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Nenhum resultado deste tipo entre as quedas destacadas.";
      list.appendChild(li);
      return;
    }
    items.forEach(([data, adv, placar, res], i) => {
      const li = document.createElement("li");
      li.className = "result result--" + res;
      li.style.animationDelay = i * 60 + "ms";
      const t = document.createElement("time"); t.textContent = data;
      const teams = document.createElement("span"); teams.className = "result__teams";
      const b = document.createElement("b"); b.textContent = placar;
      teams.append("NCR ", b, " " + adv);
      const badge = document.createElement("span"); badge.className = "badge"; badge.textContent = RES_LABEL[res];
      li.append(t, teams, badge);
      list.appendChild(li);
    });
  }

  function renderSeason() {
    const s = SEASONS[season];
    const [v, e, d] = s.rec;
    const total = v + e + d;
    $$("#seasonChips .chip-btn").forEach((b) => {
      const on = b.dataset.year === season;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    $("#seasonYear").textContent = season;
    $("#seasonName").textContent = s.nome;
    $("#seasonText").textContent = s.resumo;
    $("#seasonHighlight").textContent = s.marco;
    setNum($("#numGames"), total); setNum($("#numWins"), v); setNum($("#numDraws"), e); setNum($("#numLosses"), d);
    $("#barW").style.width = (v / total) * 100 + "%";
    $("#barD").style.width = (e / total) * 100 + "%";
    $("#barL").style.width = (d / total) * 100 + "%";
    $("#seasonBar").setAttribute("aria-label", `${v} Booyahs, ${e} Top 5 e ${d} outras colocações`);
    renderResults();
  }

  seasonChips.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-year]");
    if (!b || b.dataset.year === season) return;
    season = b.dataset.year;
    renderSeason();
  });
  $("#resultFilters").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-res]");
    if (!b) return;
    resFilter = b.dataset.res;
    $$("#resultFilters .chip-btn").forEach((x) => {
      const on = x === b;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-pressed", String(on));
    });
    renderResults();
  });
  renderSeason();
  }

  /* ---------- História: capítulo ativo e barra de progresso ---------- */
  const chapters = $$(".chapter");
  const histBtns = $$("#histNav button");
  const histBar = $("#histProgress");
  const storyBox = $("#storyChapters");

  function updateStoryProgress() {
    if (current !== "historia" || !storyBox) return;
    const r = storyBox.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.5 - r.top) / r.height, 0), 1);
    histBar.style.transform = `scaleY(${p})`;
  }

  function setActiveChapter(i) {
    histBtns.forEach((b, k) => b.classList.toggle("is-active", k === i));
  }
  if ("IntersectionObserver" in window) {
    const ch = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActiveChapter(chapters.indexOf(en.target)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    chapters.forEach((c) => ch.observe(c));
  }
  histBtns.forEach((b) => b.addEventListener("click", () => {
    chapters[+b.dataset.ch].scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }));

  $$(".flip").forEach((f) => f.addEventListener("click", () => {
    f.setAttribute("aria-pressed", String(f.getAttribute("aria-pressed") !== "true"));
  }));

  /* ---------- Vestiário ---------- */
  const rosterEl = $("#roster");
  if (rosterEl) {
  const searchEl = $("#rosterSearch");
  const dlg = $("#playerDialog");
  let posFilter = "Todos";
  let visible = [];
  let openIndex = -1;

  function filterPlayers() {
    const q = searchEl.value.trim().toLowerCase();
    return PLAYERS.filter((p) => (posFilter === "Todos" || p.pos === posFilter) &&
      (!q || p.nome.toLowerCase().includes(q) || pad(p.num) === q || String(p.num) === q));
  }

  function renderRoster() {
    visible = filterPlayers();
    rosterEl.textContent = "";
    visible.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "player"; b.style.animationDelay = i * 40 + "ms";
      b.setAttribute("aria-label", `${p.nome}, ${p.pos}. Abrir ficha`);
      const num = document.createElement("span"); num.className = "player__num"; num.setAttribute("aria-hidden", "true"); num.textContent = p.pos === "Comissão" ? "CT" : pad(p.num);
      const pos = document.createElement("span"); pos.className = "player__pos"; pos.textContent = p.pos;
      const name = document.createElement("span"); name.className = "player__name"; name.textContent = p.nome;
      const more = document.createElement("span"); more.className = "player__more"; more.textContent = "Ver ficha →";
      b.append(num, pos, name, more);
      b.addEventListener("click", () => openPlayer(i));
      rosterEl.appendChild(b);
    });
    $("#rosterEmpty").hidden = visible.length > 0;
    $("#rosterCount").textContent = `Mostrando ${visible.length} de ${PLAYERS.length}`;
  }

  function fillDialog(i) {
    const p = visible[i];
    openIndex = i;
    $("#dlgNum").textContent = p.pos === "Comissão" ? "CT" : pad(p.num);
    $("#dlgPos").textContent = p.pos;
    $("#dlgName").textContent = p.nome;
    $("#dlgSince").textContent = p.desde;
    $("#dlgBio").textContent = p.bio;
    $("#dlgPrev").disabled = visible.length < 2;
    $("#dlgNext").disabled = visible.length < 2;
  }
  function openPlayer(i) {
    fillDialog(i);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  $("#dlgPrev").addEventListener("click", () => fillDialog((openIndex - 1 + visible.length) % visible.length));
  $("#dlgNext").addEventListener("click", () => fillDialog((openIndex + 1) % visible.length));
  $("#dlgClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  $("#rosterChips").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-pos]");
    if (!b) return;
    posFilter = b.dataset.pos;
    $$("#rosterChips .chip-btn").forEach((x) => {
      const on = x === b;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-pressed", String(on));
    });
    renderRoster();
  });
  searchEl.addEventListener("input", renderRoster);
  renderRoster();
  }

  /* ---------- Formulário: Fazer Parte da NCR ---------- */
  const form = $("#joinForm");
  if (form) {
  const resultBox = $("#joinResult");
  const fieldPos = $("#fieldPos");

  form.addEventListener("change", (e) => {
    if (e.target.name === "perfil") fieldPos.hidden = e.target.value !== "Atleta";
  });

  function setError(input, msgEl, msg) {
    msgEl.textContent = msg;
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !msg;
  }
  function validate() {
    const nome = form.nome.value.trim();
    const digits = form.contato.value.replace(/\D/g, "");
    const okNome = setError(form.nome, $("#eNome"), nome.length < 3 ? "Informe seu nome completo." : "");
    const okTel = setError(form.contato, $("#eContato"), digits.length < 10 || digits.length > 13 ? "Informe um WhatsApp válido com DDD." : "");
    if (!okNome) form.nome.focus(); else if (!okTel) form.contato.focus();
    return okNome && okTel;
  }
  form.nome.addEventListener("input", () => { if (form.nome.getAttribute("aria-invalid")) $("#eNome").textContent = "", form.nome.removeAttribute("aria-invalid"); });
  form.contato.addEventListener("input", () => { if (form.contato.getAttribute("aria-invalid")) $("#eContato").textContent = "", form.contato.removeAttribute("aria-invalid"); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    const perfil = form.perfil.value;
    const pos = perfil === "Atleta" && form.posicao.value ? ` (${form.posicao.value})` : "";
    const msg = form.mensagem.value.trim();
    const text = `Olá, NCR Sports! Meu nome é ${form.nome.value.trim()}. Quero participar como ${perfil}${pos}. Meu contato: ${form.contato.value.trim()}.${msg ? " Mensagem: " + msg : ""}`;

    resultBox.textContent = "";
    const title = document.createElement("strong");
    const note = document.createElement("p");
    if (CONFIG.whatsapp) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      title.textContent = "Quase lá!";
      note.textContent = "Abrimos o WhatsApp com a sua mensagem pronta. É só enviar.";
      resultBox.append(title, note);
    } else if (CONFIG.email) {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Quero fazer parte da NCR Sports")}&body=${encodeURIComponent(text)}`;
      title.textContent = "Quase lá!";
      note.textContent = "Abrimos o seu e-mail com a mensagem pronta. É só enviar.";
      resultBox.append(title, note);
    } else {
      title.textContent = "Mensagem pronta";
      note.textContent = "O envio automático ainda não está configurado. Copie a mensagem e mande para o time.";
      const pre = document.createElement("pre"); pre.textContent = text;
      const copy = document.createElement("button");
      copy.type = "button"; copy.className = "btn btn--sm btn--ghost"; copy.textContent = "Copiar mensagem";
      copy.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(text); copy.textContent = "Copiado!"; }
        catch { copy.textContent = "Selecione e copie o texto acima"; }
      });
      resultBox.append(title, note, pre, copy);
    }
    resultBox.hidden = false;
    resultBox.focus();
  });
  }

  /* ---------- Rodapé e início ---------- */
  $("#ano").textContent = new Date().getFullYear();
  onScroll();
  navigate();
})();