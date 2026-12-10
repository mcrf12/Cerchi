"use strict";

const byId = (id) => document.getElementById(id);
const fold = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const orderedPeople = Object.entries(pessoas).sort(([, a], [, b]) => a.nome.localeCompare(b.nome, "pt-BR"));
const orderedSources = Object.keys(acervo).reverse();
const docLabels = { copia: "Cópia no site", recorte: "Imagem no site", digitalizacao: "Digitalização no acervo", link: "Consulta externa", referencia: "Referência" };
const relationshipLabels = { familia: "Filiação confirmada pela família", pesquisa: "Filiação em pesquisa" };
const scrollBox = byId("tree-scroll");
const tree = byId("pedigree");
const dialog = byId("detalhe");
const detail = byId("detalhe-corpo");
const dialogBack = dialog.querySelector(".back");
const generation = byId("geracoes");
const personSearch = byId("pessoa-busca");
const sourceSearch = byId("fonte-busca");
const sourceFilter = byId("fonte-filtro");
const layout = { cardWidth: 160, cardHeight: 68, col: 176, row: 104, padding: 20 };
const pageSize = 12;
let root = "aida";
let mode = "tree";
let visibleSources = pageSize;
let dialogTrail = [];
let openedFrom;

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function button(text, className, key, id) {
  const item = el("button", className, text);
  item.type = "button";
  if (key) item.dataset[key] = id;
  return item;
}

function externalLink(title, href, className) {
  const link = el("a", className, title);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function personCard(id, isRoot = false, diagram = false) {
  const person = pessoas[id];
  const card = button("", isRoot ? "person-card root" : "person-card", "pessoa", id);
  const name = diagram && person.nomeNoDiagrama ? person.nomeNoDiagrama : person.nome;
  card.append(el("strong", "", name));
  if (name !== person.nome) card.title = person.nome;
  const label = [person.data, person.nome === "Rosa" ? "Mãe de Maria Recidivi" : ""].filter(Boolean).join(" · ");
  if (label) card.append(el("small", "", label));
  return card;
}

function measureBranch(id, depth, limit) {
  const person = pessoas[id];
  const parents = depth + 1 < limit ? (person.pais || []) : [];
  const branches = parents.map((parent) => measureBranch(parent, depth + 1, limit));
  const slots = branches.length ? branches.reduce((sum, branch) => sum + branch.slots, 0) : 1;
  const height = Math.max(depth + 1, ...branches.map((branch) => branch.height));
  return { id, depth, branches, slots, height };
}

function drawLine(fragment, x1, y1, x2, y2, evidence) {
  const horizontal = y1 === y2;
  const line = el("span", `connector ${horizontal ? "horizontal" : "vertical"} ${evidence || ""}`);
  line.setAttribute("aria-hidden", "true");
  line.style.left = Math.min(x1, x2) + "px";
  line.style.top = Math.min(y1, y2) + "px";
  line.style[horizontal ? "width" : "height"] = Math.abs(horizontal ? x2 - x1 : y2 - y1) + "px";
  fragment.append(line);
}

function drawTree() {
  const limit = generation.value === "todas" ? Infinity : Number(generation.value);
  const branch = measureBranch(root, 0, limit);
  const { col, row, padding, cardWidth, cardHeight } = layout;
  const width = Math.max(branch.slots * col + padding * 2, scrollBox.clientWidth);
  const offset = (width - branch.slots * col) / 2;
  const lines = document.createDocumentFragment();
  const cards = document.createDocumentFragment();

  function draw(node, start) {
    const y = padding + (branch.height - node.depth - 1) * row;
    let branchStart = start;
    const parents = node.branches.map((parent) => {
      const position = draw(parent, branchStart);
      branchStart += parent.slots;
      return position;
    });
    const center = parents.length ? (parents[0].x + parents.at(-1).x) / 2 : offset + (start + .5) * col;
    if (parents.length) {
      const connectorY = y - (row - cardHeight) / 2;
      const evidence = pessoas[node.id].vinculo;
      for (const parent of parents) {
        drawLine(lines, parent.x, parent.y + cardHeight, parent.x, connectorY, evidence);
      }
      drawLine(lines, parents[0].x, connectorY, parents.at(-1).x, connectorY, evidence);
      drawLine(lines, center, connectorY, center, y, evidence);
    }
    const card = personCard(node.id, node.id === root, true);
    card.style.left = (center - cardWidth / 2) + "px";
    card.style.top = y + "px";
    cards.append(card);
    return { x: center, y };
  }

  const origin = draw(branch, 0);
  tree.style.width = width + "px";
  tree.style.height = padding * 2 + (branch.height - 1) * row + cardHeight + "px";
  tree.replaceChildren(lines, cards);
  scrollBox.scrollLeft = origin.x - scrollBox.clientWidth / 2;
}

function renderPeople() {
  const search = fold(personSearch.value.trim());
  const alphabetical = mode === "list" || Boolean(search);
  const personList = byId("person-list");
  scrollBox.hidden = alphabetical;
  personList.hidden = !alphabetical;
  byId("geracoes-controle").hidden = alphabetical;
  byId("voltar-raiz").hidden = root === "aida" || alphabetical;
  byId("modo-arvore").setAttribute("aria-pressed", String(!alphabetical));
  byId("modo-lista").setAttribute("aria-pressed", String(alphabetical));
  if (!alphabetical) {
    drawTree();
    byId("person-status").textContent = "Diagrama da família exibido.";
    return;
  }
  const matches = orderedPeople.filter(([, person]) => {
    const text = fold([person.nome, person.lugar, person.data].filter(Boolean).join(" "));
    return search.split(/\s+/).every((word) => text.includes(word));
  });
  personList.replaceChildren(...matches.map(([id]) => personCard(id)));
  if (!matches.length) personList.append(el("p", "empty", "Nenhuma pessoa encontrada. Tente outro nome."));
  byId("person-status").textContent = `${matches.length} pessoas encontradas.`;
}

function sourceType(source) {
  if (source.copia) return "copia";
  if (source.imagem) return "recorte";
  if (source.digitalizacao) return "digitalizacao";
  if (source.url) return "link";
  return "referencia";
}

function sourceRow(id) {
  const source = acervo[id];
  const row = button("", "source-row", "fonte", id);
  const entry = el("span", "entry");
  entry.append(el("strong", "", source.titulo), el("small", "", source.arquivo));
  row.append(entry, el("span", "tag", docLabels[sourceType(source)]));
  return row;
}

function renderSources() {
  const search = fold(sourceSearch.value.trim());
  const type = sourceFilter.value;
  const matches = orderedSources.filter((id) => {
    const source = acervo[id];
    if (type === "link" && !source.url && !source.digitalizacao) return false;
    if (type === "imagem" && !source.imagem) return false;
    if (type === "referencia" && sourceType(source) !== "referencia") return false;
    const text = fold([id, source.titulo, source.arquivo, source.categoria, source.paroquia, source.cota, source.nota].filter(Boolean).join(" "));
    return search.split(/\s+/).every((word) => text.includes(word));
  });
  const list = byId("fontes-lista");
  list.replaceChildren(...matches.slice(0, visibleSources).map(sourceRow));
  if (!matches.length) list.append(el("p", "empty", "Nenhuma fonte encontrada. Experimente outro nome ou paróquia."));
  const showing = Math.min(visibleSources, matches.length);
  byId("fontes-status").textContent = `${showing} de ${matches.length} fontes`;
  byId("mais-fontes").hidden = showing === matches.length;
}

function renderFeatures() {
  const features = { S199: "Candeglia · 1822", S185: "Vaiano · 1823", S202: "Usella · 1841" };
  for (const [id, date] of Object.entries(features)) {
    const source = acervo[id];
    const card = button("", "feature", "fonte", id);
    const image = el("img");
    image.src = source.miniatura;
    image.alt = "";
    image.loading = "lazy";
    const copy = el("span", "feature-text");
    copy.append(el("span", "", date), el("strong", "", source.titulo), el("small", "", "Ver documento"));
    card.append(image, copy);
    byId("fontes-destaque").append(card);
  }
}

function renderResearch() {
  for (const item of linhasDePesquisa) {
    const card = el("article", "research-card");
    const links = el("div", "research-links");
    links.append(button("Abrir ficha", "text-button", "pessoa", item.pessoa), button("Ver fonte", "text-button", "fonte", item.fonte));
    card.append(el("p", "eyebrow", item.lugar), el("h3", "", item.titulo), el("p", "", item.texto), links);
    byId("pesquisa-lista").append(card);
  }
}

function relatedGroup(title, ids) {
  const fragment = document.createDocumentFragment();
  if (!ids.length) return fragment;
  const links = el("div", "related-people");
  for (const id of ids) {
    const name = id === "rosa-recidivi" ? "Rosa (ramo Recidivi)" : pessoas[id].nome;
    links.append(button(name, "", "pessoa", id));
  }
  fragment.append(el("h3", "detail-subtitle", title), links);
  return fragment;
}

function detailTitle(title, label) {
  const heading = el("h2", "", title);
  heading.id = "detalhe-titulo";
  heading.tabIndex = -1;
  detail.append(el("p", "eyebrow", label), heading);
}

function personDetail(id) {
  const person = pessoas[id];
  const parents = person.pais || [];
  const children = orderedPeople.filter(([, other]) => other.pais?.includes(id)).map(([child]) => child);
  const extra = (person.relacionados || []).filter((related) => !children.includes(related) && !parents.includes(related));
  detailTitle(person.nome, "Ficha familiar");
  const meta = [person.data, person.lugar].filter(Boolean).join(" · ");
  if (meta) detail.append(el("p", "detail-meta", meta));
  detail.append(el("p", "", person.resumo));
  if (person.fatos?.length) {
    const facts = el("ul", "detail-points");
    for (const fact of person.fatos) facts.append(el("li", "", fact));
    detail.append(facts);
  }
  if (person.ressalva) {
    const note = el("div", "research-note", "");
    note.append(el("strong", "", "O que sabemos até aqui"), el("span", "", person.ressalva));
    detail.append(note);
  }
  const parentLabel = relationshipLabels[person.vinculo] || "Pais documentados";
  detail.append(relatedGroup(parentLabel, parents));
  const documentedChildren = children.filter((child) => pessoas[child].vinculo !== "pesquisa" && child !== "benedetto-1825");
  detail.append(relatedGroup("Filhos", documentedChildren));
  detail.append(relatedGroup("Outros registros de família", [...children.filter((child) => !documentedChildren.includes(child)), ...extra]));
  if (parents.length) detail.append(button("Ver ascendência no diagrama", "button secondary small", "ancestral", id));
  if (person.fontes?.length) {
    const list = el("div");
    list.append(...person.fontes.map(sourceRow));
    detail.append(el("h3", "detail-subtitle", "Fontes da ficha"), list);
  }
}

function manuscriptImage(source, alt) {
  const image = el("img");
  image.src = source.imagem;
  image.alt = alt;
  return image;
}

function excerpt(source, part, number) {
  const [left, top, right, bottom] = part.area;
  const width = right - left;
  const height = bottom - top;
  const heading = el("h4", "excerpt-heading", `${number}. ${part.rotulo}`);
  const image = manuscriptImage(source, part.rotulo);
  const crop = el("div", "excerpt-crop");
  const imageArea = el("div", "excerpt-scroll");
  const zoom = button("Ampliar trecho", "text-button");
  zoom.setAttribute("aria-expanded", "false");
  zoom.addEventListener("click", () => {
    const enlarged = zoom.getAttribute("aria-expanded") === "true";
    imageArea.classList.toggle("enlarged", !enlarged);
    imageArea.tabIndex = enlarged ? -1 : 0;
    imageArea.scrollLeft = 0;
    zoom.setAttribute("aria-expanded", String(!enlarged));
    zoom.textContent = enlarged ? "Ampliar trecho" : "Reduzir trecho";
  });
  function sizeCrop() {
    if (!image.naturalWidth) return;
    crop.style.aspectRatio = (image.naturalWidth * width) / (image.naturalHeight * height);
    image.style.width = 10000 / width + "%";
    image.style.left = -100 * left / width + "%";
    image.style.top = -100 * top / height + "%";
  }
  image.addEventListener("load", sizeCrop, { once: true });
  sizeCrop();
  crop.append(image);
  imageArea.append(crop);
  const figure = el("figure", "excerpt");
  figure.append(heading, imageArea, el("figcaption", "", part.leitura), zoom);
  return figure;
}

function documentPreview(source, parts) {
  if (!parts.length) {
    const preview = externalLink("", source.imagem, "document-image");
    preview.append(manuscriptImage(source, "Digitalização do registro: " + source.titulo));
    return preview;
  }
  const block = el("section", "document-reader");
  block.append(el("h3", "detail-subtitle", "Trechos do registro"));
  for (const [index, part] of parts.entries()) block.append(excerpt(source, part, index + 1));

  const page = el("details", "document-page");
  const pageLabel = source.copia ? "Ver localização na página inteira" : "Ver localização no extrato";
  page.append(el("summary", "", pageLabel));
  const markedPage = el("div", "marked-page");
  markedPage.append(manuscriptImage(source, "Imagem do documento com a localização numerada dos trechos."));
  for (const [index, part] of parts.entries()) {
    const [left, top, right, bottom] = part.area;
    const marker = el("span", "page-marker");
    marker.append(el("span", "", String(index + 1)));
    marker.style.left = left + "%";
    marker.style.top = top + "%";
    marker.style.width = right - left + "%";
    marker.style.height = bottom - top + "%";
    marker.setAttribute("aria-hidden", "true");
    markedPage.append(marker);
  }
  page.append(markedPage);
  block.append(page);
  return block;
}

function sourceDetail(id) {
  const source = acervo[id];
  detailTitle(source.titulo, source.categoria);
  const meta = el("dl", "document-meta");
  const fields = [
    ["Acervo", source.arquivo], ["Paróquia ou lugar", source.paroquia],
    ["Referência", source.cota], ["Evidência", source.evidencia], ["Acesso", docLabels[sourceType(source)]],
  ];
  for (const [label, value] of fields) {
    if (value) meta.append(el("dt", "", label), el("dd", "", value));
  }
  detail.append(meta);
  if (source.nota) detail.append(el("p", "", source.nota));
  const note = notasDeFonte[id];
  if (note) detail.append(el("p", "", note.texto));
  if (source.imagem) detail.append(documentPreview(source, trechosDosDocumentos[id] || []));
  const links = el("div", "document-actions");
  if (source.copia) links.append(externalLink("Abrir cópia integral", source.copia, "button secondary"));
  else if (source.imagem) links.append(externalLink("Abrir imagem do extrato", source.imagem, "button secondary"));
  if (source.digitalizacao) links.append(externalLink("Abrir digitalização no acervo", source.digitalizacao, "button primary"));
  if (source.continuacao) links.append(externalLink("Ver página seguinte", source.continuacao, "button secondary"));
  if (source.url && source.url !== source.digitalizacao) {
    links.append(externalLink("Consultar origem", source.url, source.digitalizacao ? "button secondary" : "button primary"));
  }
  if (links.childElementCount) detail.append(links);
  if (note?.volumes?.length) {
    const volumes = el("div", "document-actions");
    for (const [label, url] of note.volumes) volumes.append(externalLink(label, url, "button secondary"));
    detail.append(el("h3", "detail-subtitle", "Volumes consultados"), volumes);
  }
  if (note?.registros.length) detail.append(el("h3", "detail-subtitle", "Registros citados"), ...note.registros.map(sourceRow));
  const records = orderedPeople.filter(([, person]) => person.fontes?.includes(id)).map(([person]) => person);
  detail.append(relatedGroup("Pessoas que citam esta fonte", records));
}

function presentDetail() {
  const { kind, id } = dialogTrail.at(-1);
  detail.replaceChildren();
  if (kind === "pessoa") personDetail(id);
  else sourceDetail(id);
  dialogBack.hidden = dialogTrail.length < 2;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  byId("detalhe-titulo").focus({ preventScroll: true });
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("button[data-pessoa], button[data-fonte], button[data-ancestral]");
  if (!trigger) return;
  if (trigger.dataset.ancestral) {
    root = trigger.dataset.ancestral;
    mode = "tree";
    personSearch.value = "";
    dialog.close();
    renderPeople();
    byId("arvore").scrollIntoView();
    scrollBox.focus({ preventScroll: true });
    return;
  }
  if (!dialog.open) openedFrom = trigger;
  const kind = trigger.dataset.pessoa ? "pessoa" : "fonte";
  dialogTrail.push({ kind, id: trigger.dataset[kind] });
  presentDetail();
});

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialogBack.addEventListener("click", () => {
  dialogTrail.pop();
  presentDetail();
});
dialog.addEventListener("close", () => {
  dialogTrail = [];
  if (document.activeElement !== scrollBox && openedFrom?.isConnected) openedFrom.focus({ preventScroll: true });
  openedFrom = null;
});
byId("modo-arvore").addEventListener("click", () => {
  mode = "tree";
  personSearch.value = "";
  renderPeople();
});
byId("modo-lista").addEventListener("click", () => {
  mode = "list";
  renderPeople();
});
byId("voltar-raiz").addEventListener("click", () => {
  root = "aida";
  renderPeople();
  scrollBox.focus({ preventScroll: true });
});
generation.addEventListener("change", renderPeople);
personSearch.addEventListener("input", renderPeople);
let scrollWidth = 0;
const treeResize = new ResizeObserver(() => {
  if (scrollBox.hidden || scrollBox.clientWidth === scrollWidth) return;
  scrollWidth = scrollBox.clientWidth;
  drawTree();
});
treeResize.observe(scrollBox);
for (const [element, event] of [[sourceSearch, "input"], [sourceFilter, "change"]]) {
  element.addEventListener(event, () => {
    visibleSources = pageSize;
    renderSources();
  });
}
byId("mais-fontes").addEventListener("click", () => {
  const previous = visibleSources;
  visibleSources += pageSize;
  renderSources();
  byId("fontes-lista").children[previous]?.focus();
});

renderPeople();
renderFeatures();
renderSources();
renderResearch();
