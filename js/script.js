/* Projekt-Blog – Navigation und Darstellung
   Routen:  #/                Startseite
            #/thema/<slug>    alle Beiträge eines Themas
            #/beitrag/<slug>  einzelner Beitrag
            #/tag/<tag>       Beiträge mit Schlagwort
            #/suche/<text>    Suchergebnis                       */

const ansicht = document.getElementById("ansicht");
const nav = document.getElementById("themenNav");
const sucheFeld = document.getElementById("suche");
const seitenleiste = document.getElementById("seitenleiste");
const abdunkeln = document.getElementById("abdunkeln");
const menueBtn = document.getElementById("menueBtn");

document.getElementById("jahr").textContent = new Date().getFullYear();

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const thema = slug => THEMEN.find(t => t.slug === slug);
const imThema = slug => BEITRAEGE.filter(b => b.thema === slug);
const tagLink = t => `#/tag/${encodeURIComponent(t)}`;

/* ---------- Seitenleiste ---------- */
function baueNavigation() {
  let html = `<a href="#/" class="nav-start" data-route="start"><i class="fas fa-house"></i> Startseite</a>
              <div class="nav-titel">Themen</div>`;
  THEMEN.forEach(t => {
    const liste = imThema(t.slug);
    html += `<details class="ordner" data-thema="${t.slug}">
      <summary>
        <i class="fas fa-folder ordner-zu"></i><i class="fas fa-folder-open ordner-auf"></i>
        <span>${esc(t.titel)}</span><span class="anzahl">${liste.length}</span>
      </summary>
      <ul>
        <li><a href="#/thema/${t.slug}" class="alle" data-route="thema/${t.slug}">Alle anzeigen</a></li>
        ${liste.map(b => `<li><a href="#/beitrag/${b.slug}" data-route="beitrag/${b.slug}">${esc(b.titel)}</a></li>`).join("")}
      </ul>
    </details>`;
  });
  nav.innerHTML = html;
}

function markiereNavigation(route, themaSlug) {
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("aktiv", a.dataset.route === route));
  if (themaSlug) {
    const d = nav.querySelector(`details[data-thema="${themaSlug}"]`);
    if (d) d.open = true;
  }
}

/* ---------- Bausteine ---------- */
function vorschau(b) {
  const m = b.medien || {};
  if (m.typ === "youtube") return `<img src="https://img.youtube.com/vi/${m.id}/hqdefault.jpg" alt="" loading="lazy"><span class="badge"><i class="fas fa-play"></i> Video</span>`;
  if (m.typ === "bild") return `<img src="${m.src}" alt="" loading="lazy" class="enthalten"><span class="badge"><i class="fas fa-image"></i> Bild</span>`;
  if (m.typ === "simulation") return `<div class="platzhalter"><i class="fas fa-cube"></i></div><span class="badge"><i class="fas fa-cube"></i> Interaktiv 3D</span>`;
  return `<div class="platzhalter"><i class="fas fa-file-lines"></i></div>`;
}

function karte(b) {
  const t = thema(b.thema);
  return `<a class="karte" href="#/beitrag/${b.slug}">
    <div class="karte-bild">${vorschau(b)}</div>
    <div class="karte-text">
      <span class="karte-thema"><i class="fas ${t.icon}"></i> ${esc(t.titel)}</span>
      <h3>${esc(b.titel)}</h3>
      <p>${esc(b.kurz)}</p>
      <div class="tags">${b.tags.map(x => `<span>${esc(x)}</span>`).join("")}</div>
    </div>
  </a>`;
}

const raster = liste => liste.length
  ? `<div class="karten">${liste.map(karte).join("")}</div>`
  : `<p class="leer">Keine Beiträge gefunden.</p>`;

function medien(b) {
  const m = b.medien || {};
  if (m.typ === "youtube") return `<div class="video"><iframe src="https://www.youtube.com/embed/${m.id}" title="${esc(b.titel)}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  if (m.typ === "bild") return `<figure class="bild"><img src="${m.src}" alt="${esc(b.titel)}"></figure>`;
  if (m.typ === "simulation") return `<div class="simulation"><iframe src="${m.src}" title="${esc(b.titel)}" allow="fullscreen" allowfullscreen></iframe></div>`;
  return "";
}

const linkIcon = { github: "fab fa-github", pdf: "fas fa-file-pdf", link: "fas fa-up-right-from-square" };

/* ---------- Ansichten ---------- */
function start() {
  const themen = THEMEN.map(t => `<a class="themen-kachel" href="#/thema/${t.slug}">
      <i class="fas ${t.icon}"></i>
      <strong>${esc(t.titel)}</strong>
      <span>${imThema(t.slug).length} ${imThema(t.slug).length === 1 ? "Beitrag" : "Beiträge"}</span>
    </a>`).join("");
  return `<section class="hero">
      <p class="vorzeile">Projekt-Blog</p>
      <h1>Projekte aus Robotik, Automatisierung, Elektronik und Sicherheitstechnik</h1>
      <p>Hier werden Projekte aus verschiedenen Bereichen präsentiert, von Webentwicklung und Elektronikdesign bis hin zur Automatisierungstechnik und Robotik.</p>
    </section>
    <h2 class="abschnitt">Themen</h2>
    <div class="themen-kacheln">${themen}</div>
    <h2 class="abschnitt">Neueste Beiträge</h2>
    ${raster(BEITRAEGE)}`;
}

function themaSeite(slug) {
  const t = thema(slug);
  if (!t) return nichtGefunden();
  return `<nav class="pfad"><a href="#/">Start</a> / <span>${esc(t.titel)}</span></nav>
    <header class="seiten-kopf">
      <i class="fas ${t.icon}"></i>
      <div><h1>${esc(t.titel)}</h1><p>${esc(t.beschreibung)}</p></div>
    </header>
    ${raster(imThema(slug))}`;
}

function beitragSeite(slug) {
  const b = BEITRAEGE.find(x => x.slug === slug);
  if (!b) return nichtGefunden();
  const t = thema(b.thema);
  const geschwister = imThema(b.thema);
  const i = geschwister.indexOf(b);
  const vor = geschwister[i - 1], nach = geschwister[i + 1];

  const autor = b.autor ? `<span class="autor"><i class="fas fa-user-pen"></i> ${esc(b.autor.rolle)}: <strong>${esc(b.autor.name)}</strong></span>` : "";
  const links = (b.links || []).map(l => `<a class="knopf" href="${l.url}" target="_blank" rel="noopener"><i class="${linkIcon[l.typ] || linkIcon.link}"></i> ${esc(l.label)}</a>`).join("");
  const quelle = b.quelle ? `<p class="quelle"><i class="fas fa-circle-info"></i> ${esc(b.quelle.text)}: <a href="${b.quelle.url}" target="_blank" rel="noopener"><i class="fab fa-github"></i> ${esc(b.quelle.url.replace("https://github.com/", "").replace(/\.git$/, ""))}</a></p>` : "";
  const hinweis = b.autor ? `<p class="hinweis"><i class="fas fa-handshake"></i> Die ${esc(b.autor.rolle)} wurde von <strong>${esc(b.autor.name)}</strong> erstellt.</p>` : "";

  return `<nav class="pfad"><a href="#/">Start</a> / <a href="#/thema/${t.slug}">${esc(t.titel)}</a> / <span>${esc(b.titel)}</span></nav>
    <article class="beitrag">
      <header>
        <a class="karte-thema" href="#/thema/${t.slug}"><i class="fas ${t.icon}"></i> ${esc(t.titel)}</a>
        <h1>${esc(b.titel)}</h1>
        <div class="meta">${autor}<div class="tags">${b.tags.map(x => `<a href="${tagLink(x)}">${esc(x)}</a>`).join("")}</div></div>
      </header>
      ${medien(b)}
      <div class="text">${b.text.map(p => `<p>${p}</p>`).join("")}</div>
      ${hinweis}
      ${links ? `<div class="knoepfe">${links}</div>` : ""}
      ${quelle}
    </article>
    <nav class="blaettern">
      ${vor ? `<a href="#/beitrag/${vor.slug}"><small><i class="fas fa-arrow-left"></i> Vorheriger</small>${esc(vor.titel)}</a>` : "<span></span>"}
      ${nach ? `<a href="#/beitrag/${nach.slug}" class="rechts"><small>Nächster <i class="fas fa-arrow-right"></i></small>${esc(nach.titel)}</a>` : "<span></span>"}
    </nav>`;
}

function tagSeite(tag) {
  const liste = BEITRAEGE.filter(b => b.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
  return `<nav class="pfad"><a href="#/">Start</a> / <span>Schlagwort</span></nav>
    <header class="seiten-kopf"><i class="fas fa-tag"></i><div><h1>${esc(tag)}</h1><p>${liste.length} ${liste.length === 1 ? "Beitrag" : "Beiträge"} mit diesem Schlagwort</p></div></header>
    ${raster(liste)}`;
}

function suchSeite(q) {
  const s = q.toLowerCase();
  const liste = BEITRAEGE.filter(b =>
    [b.titel, b.kurz, thema(b.thema).titel, ...b.tags, ...b.text].join(" ").toLowerCase().includes(s));
  return `<header class="seiten-kopf"><i class="fas fa-magnifying-glass"></i><div><h1>Suche: „${esc(q)}“</h1><p>${liste.length} ${liste.length === 1 ? "Treffer" : "Treffer"}</p></div></header>
    ${raster(liste)}`;
}

function nichtGefunden() {
  return `<section class="hero"><h1>Seite nicht gefunden</h1><p><a href="#/">Zur Startseite</a></p></section>`;
}

/* ---------- Router ---------- */
function zeige() {
  const teile = location.hash.replace(/^#\/?/, "").split("/");
  const art = teile[0] || "";
  const wert = decodeURIComponent(teile.slice(1).join("/"));
  let html, route = "", themaSlug = null;

  if (art === "thema") { html = themaSeite(wert); route = `thema/${wert}`; themaSlug = wert; }
  else if (art === "beitrag") {
    html = beitragSeite(wert); route = `beitrag/${wert}`;
    const b = BEITRAEGE.find(x => x.slug === wert); themaSlug = b && b.thema;
  }
  else if (art === "tag") html = tagSeite(wert);
  else if (art === "suche") html = suchSeite(wert);
  else { html = start(); route = "start"; }

  if (art !== "suche") sucheFeld.value = "";
  ansicht.innerHTML = html;
  markiereNavigation(route, themaSlug);
  document.title = (ansicht.querySelector("h1")?.textContent || "Projekt-Blog") + " – Mayra Diaz";
  window.scrollTo(0, 0);
  menue(false);
}

/* ---------- Suche ---------- */
sucheFeld.addEventListener("input", () => {
  const q = sucheFeld.value.trim();
  history.replaceState(null, "", q ? `#/suche/${encodeURIComponent(q)}` : "#/");
  ansicht.innerHTML = q ? suchSeite(q) : start();
  markiereNavigation(q ? "" : "start");
});

/* ---------- Mobiles Menü ---------- */
function menue(auf) {
  seitenleiste.classList.toggle("offen", auf);
  abdunkeln.classList.toggle("sichtbar", auf);
  menueBtn.setAttribute("aria-expanded", auf);
}
menueBtn.addEventListener("click", () => menue(true));
document.getElementById("schliessenBtn").addEventListener("click", () => menue(false));
abdunkeln.addEventListener("click", () => menue(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") menue(false); });

/* Alte Links (#home, #projects) weiterleiten */
if (location.hash === "#home") location.replace("#/");
if (location.hash === "#projects") location.replace("#/");

baueNavigation();
window.addEventListener("hashchange", zeige);
zeige();
