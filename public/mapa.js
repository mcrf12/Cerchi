// Mapa "Onde nasceram".
// Lê pessoas e pais de dados.js e os lugares de mapa-dados.js. As fichas abrem pelo mesmo
// diálogo do site: cada nome é um <button data-pessoa="..."> e site.js cuida do clique.
(() => {
  "use strict";

  const RAIZ = "aida";
  const OCULTOS = new Set(["aida"]); // pessoas vivas não entram no mapa
  const RAMOS = {
    cerchi: { nome: "Cerchi · Trinci", papel: "Família de Isaia, pai de Ostilio", semente: "isaia" },
    ciardi: { nome: "Ciardi · Macii · Falcini", papel: "Família de Faustina, mãe de Ostilio", semente: "faustina" },
    recidivi: { nome: "Recidivi · Pioli", papel: "Família de Maria, mãe de Quinto", semente: "maria-recidivi" },
  };
  const CERTEZAS = {
    nascimento: "Assento de nascimento",
    declarado: "Declarado em outro registro",
    estimado: "Lugar estimado",
  };
  const DISTANCIA_GRUPO = 30; // px: pontos mais próximos que isso viram um só marcador
  const ZOOM_LUGAR = 13;

  const container = document.getElementById("mapa-toscana");
  if (!container || typeof L === "undefined" || typeof pessoas === "undefined") return;

  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const listar = new Intl.ListFormat("pt-BR", { type: "conjunction" });
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  // ---------- quem entra no mapa ----------

  function ancestrais(id, acumulado = new Set()) {
    for (const pai of pessoas[id]?.pais || []) {
      if (acumulado.has(pai)) continue;
      acumulado.add(pai);
      ancestrais(pai, acumulado);
    }
    return acumulado;
  }

  const diretos = [...ancestrais(RAIZ)].filter((id) => !OCULTOS.has(id));
  const colaterais = Object.keys(pessoas).filter((id) =>
    id !== RAIZ && !OCULTOS.has(id) && !diretos.includes(id) && pessoas[id].pais?.length);

  const membrosDoRamo = Object.fromEntries(Object.entries(RAMOS).map(([ramo, info]) =>
    [ramo, new Set([info.semente, ...ancestrais(info.semente)])]));
  const ramoCache = {};
  function ramoDe(id, visitados = new Set()) {
    if (ramoCache[id]) return ramoCache[id];
    for (const [ramo, membros] of Object.entries(membrosDoRamo)) {
      if (membros.has(id)) return (ramoCache[id] = ramo);
    }
    // Irmãos e descendentes seguem o ramo do primeiro pai registrado.
    const pai = pessoas[id]?.pais?.[0];
    if (!pai || visitados.has(pai)) return null;
    visitados.add(id);
    return (ramoCache[id] = ramoDe(pai, visitados));
  }
  const ordemDoRamo = (id) => Object.keys(RAMOS).indexOf(ramoDe(id));

  function dataNascimento(id) {
    const primeira = (pessoas[id].data || "").split(" · ")[0];
    return primeira.startsWith("†") ? "" : primeira;
  }
  const anoNascimento = (id) => Number(dataNascimento(id).match(/\d{4}/)?.[0]) || 9999;
  const porRamoEAno = (a, b) => ordemDoRamo(a) - ordemDoRamo(b) || anoNascimento(a) - anoNascimento(b)
    || pessoas[a].nome.localeCompare(pessoas[b].nome, "pt-BR");

  for (const [id, nascimento] of Object.entries(nascimentos)) {
    if (!pessoas[id]) console.warn(`Mapa: "${id}" não existe em dados.js.`);
    if (!lugaresDeNascimento[nascimento.lugar]) console.warn(`Mapa: lugar "${nascimento.lugar}" de "${id}" não existe.`);
    if (!CERTEZAS[nascimento.certeza]) console.warn(`Mapa: certeza "${nascimento.certeza}" de "${id}" não é reconhecida.`);
  }

  let comIrmaos = false;
  const escopo = () => (comIrmaos ? [...diretos, ...colaterais] : diretos);

  function lugaresDe(ids) {
    const lugares = new Map();
    for (const id of ids.filter((pessoa) => nascimentos[pessoa]).sort(porRamoEAno)) {
      const lugar = nascimentos[id].lugar;
      if (!lugaresDeNascimento[lugar]) continue;
      if (!lugares.has(lugar)) lugares.set(lugar, []);
      lugares.get(lugar).push(id);
    }
    return lugares;
  }
  const lugaresVisiveis = () => lugaresDe(escopo());

  // ---------- mapa ----------

  const map = L.map(container, {
    zoomSnap: 0.5,
    scrollWheelZoom: false,
    minZoom: 7,
    maxZoom: 16,
    maxBounds: [[42.0, 8.8], [45.2, 13.2]],
    maxBoundsViscosity: 0.8,
  });
  const atribuicaoOSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const TILES_OSM = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const mapaBase = L.tileLayer(TILES_OSM, {
    maxZoom: 19, className: "map-tiles-suaves", attribution: atribuicaoOSM,
  }).addTo(map);
  const relevo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    subdomains: "abc", maxZoom: 17,
    attribution: `${atribuicaoOSM}, SRTM · <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)`,
  });
  L.control.layers({ Mapa: mapaBase, Relevo: relevo }, null, { position: "topright" }).addTo(map);

  // A roda do mouse só aproxima depois de clicar no mapa, para não prender a rolagem da página.
  map.on("click focus", () => map.scrollWheelZoom.enable());
  map.on("mouseout blur", () => map.scrollWheelZoom.disable());

  const todasAsCoordenadas = [...new Set(Object.values(nascimentos).map((n) => n.lugar))]
    .filter((lugar) => lugaresDeNascimento[lugar])
    .map((lugar) => lugaresDeNascimento[lugar].coord);
  const limitesTodos = L.latLngBounds(todasAsCoordenadas);
  // Mais folga à direita, onde ficam os nomes dos lugares.
  const folga = () => (container.clientWidth < 520
    ? { paddingTopLeft: [20, 24], paddingBottomRight: [64, 24] }
    : { paddingTopLeft: [56, 44], paddingBottomRight: [150, 44] });

  function enquadrar() {
    map.closePopup();
    if (semMovimento) map.fitBounds(limitesTodos, folga());
    else map.flyToBounds(limitesTodos, { ...folga(), duration: 0.7 });
  }

  const BotaoTodos = L.Control.extend({
    options: { position: "bottomright" },
    onAdd() {
      const caixa = L.DomUtil.create("div", "leaflet-bar map-reset");
      const botao = L.DomUtil.create("button", "", caixa);
      botao.type = "button";
      botao.textContent = "Ver todos";
      botao.title = "Mostrar todos os lugares";
      L.DomEvent.disableClickPropagation(caixa);
      L.DomEvent.on(botao, "click", enquadrar);
      return caixa;
    },
  });
  new BotaoTodos().addTo(map);

  map.fitBounds(limitesTodos, folga());

  // ---------- marcadores ----------

  const camada = L.layerGroup().addTo(map);
  const marcadorDoLugar = new Map();
  const tamanho = (n) => Math.round(22 + Math.min(n - 1, 8) * 2.5);

  function popupDoLugar(lugarId, ids) {
    const lugar = lugaresDeNascimento[lugarId];
    const caixa = make("div", "map-popup");
    const ramos = [...new Set(ids.map(ramoDe))].map((ramo) => RAMOS[ramo]?.nome).filter(Boolean);
    caixa.append(make("p", "eyebrow", `Ramo ${listar.format(ramos)}`), make("h3", "", lugar.nome),
      make("p", "map-popup-sub", lugar.detalhe));
    const lista = make("ul", "map-people");
    for (const id of ids) {
      const nascimento = nascimentos[id];
      const item = make("li");
      const nome = make("button", "map-person", pessoas[id].nome);
      nome.type = "button";
      nome.dataset.pessoa = id;
      item.append(nome, make("span", "map-person-meta", [dataNascimento(id), nascimento.base].filter(Boolean).join(" · ")),
        make("span", `map-tag is-${nascimento.certeza}`, CERTEZAS[nascimento.certeza]));
      lista.append(item);
    }
    caixa.append(lista);
    if (lugar.nota) caixa.append(make("p", "map-popup-note", lugar.nota));
    return caixa;
  }

  // Cada marca descreve um marcador antes de ele ser criado, para que os rótulos possam
  // escolher um lado livre (direita, esquerda, abaixo ou acima) sem cobrir outros pontos.
  function marcaDeLugar({ lugarId, ids }, vista) {
    const lugar = lugaresDeNascimento[lugarId];
    const ramos = [...new Set(ids.map(ramoDe))];
    const cor = ramos.length === 1 ? `var(--ramo-${ramos[0]})` : "var(--ink)";
    const estimado = ids.every((id) => nascimentos[id].certeza === "estimado");
    const s = tamanho(ids.length);
    return {
      coord: L.latLng(lugar.coord), s, rotulo: lugar.nome, prioridade: ids.length,
      html: `<span class="map-pin${estimado ? " is-estimado" : ""}" style="--pin:${cor};--size:${s}px">${ids.length > 1 ? ids.length : ""}</span>`,
      titulo: `${lugar.nome}: ${plural(ids.length, "pessoa", "pessoas")}`,
      preparar(marcador) {
        if (!vista.interativa) return;
        marcador.bindPopup(() => popupDoLugar(lugarId, ids), {
          maxWidth: 320, minWidth: 240, maxHeight: 340, autoPanPadding: [28, 28], className: "map-popup-wrap",
        });
        marcadorDoLugar.set(lugarId, marcador);
      },
    };
  }

  function marcaDeGrupo(itens, vista) {
    const ids = itens.flatMap((item) => item.ids);
    const contagem = {};
    for (const id of ids) contagem[ramoDe(id)] = (contagem[ramoDe(id)] || 0) + 1;
    let inicio = 0;
    const fatias = [];
    for (const ramo of Object.keys(RAMOS)) {
      if (!contagem[ramo]) continue;
      const fim = inicio + (contagem[ramo] / ids.length) * 360;
      fatias.push(`var(--ramo-${ramo}) ${inicio}deg ${fim}deg`);
      inicio = fim;
    }
    const lugares = itens.map((item) => lugaresDeNascimento[item.lugarId]);
    const nomes = listar.format(lugares.map((lugar) => lugar.nome));
    const regioes = [...new Set(lugares.map((lugar) => lugar.regiao))];
    const limites = L.latLngBounds(lugares.map((lugar) => lugar.coord));
    const s = tamanho(ids.length) + 8;
    return {
      coord: limites.getCenter(), s, prioridade: ids.length + 100,
      rotulo: regioes.length === 1 && regioes[0] ? regioes[0] : nomes,
      html: `<span class="map-cluster" style="--size:${s}px;--anel:conic-gradient(${fatias.join(",")})"><span>${ids.length}</span></span>`,
      titulo: `${nomes}: ${plural(ids.length, "pessoa", "pessoas")}. Selecione para aproximar.`,
      preparar(marcador) {
        if (!vista.interativa) return;
        marcador.on("click", () => {
          const opcoes = { padding: [90, 90], maxZoom: ZOOM_LUGAR };
          if (semMovimento) vista.map.fitBounds(limites, opcoes);
          else vista.map.flyToBounds(limites, { ...opcoes, duration: 0.7 });
        });
      },
    };
  }

  const regua = document.createElement("canvas").getContext("2d");
  const ALTURA_ROTULO = 17;
  function larguraDoRotulo(texto) {
    regua.font = `650 13px ${getComputedStyle(document.body).fontFamily}`;
    return regua.measureText(texto).width + 8;
  }

  function caixaDoRotulo(ponto, s, largura, lado) {
    const r = s / 2 + 3;
    if (lado === "right") return { x: ponto.x + r, y: ponto.y - ALTURA_ROTULO / 2, w: largura, h: ALTURA_ROTULO };
    if (lado === "left") return { x: ponto.x - r - largura, y: ponto.y - ALTURA_ROTULO / 2, w: largura, h: ALTURA_ROTULO };
    if (lado === "bottom") return { x: ponto.x - largura / 2, y: ponto.y + r - 2, w: largura, h: ALTURA_ROTULO };
    return { x: ponto.x - largura / 2, y: ponto.y - r + 2 - ALTURA_ROTULO, w: largura, h: ALTURA_ROTULO };
  }
  const sobrepoe = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const OFFSET = {
    right: (r) => [r, 0], left: (r) => [-r, 0], bottom: (r) => [0, r - 2], top: (r) => [0, -r + 2],
  };

  // Um rótulo só aparece fixo quando cabe sem cobrir outro ponto ou nome nem sair do mapa.
  // Quando não cabe, o nome continua no título do marcador e na janela do lugar.
  function posicionarRotulos(marcas, vista) {
    const tela = vista.map.getSize();
    const base = vista.container.getBoundingClientRect();
    const controles = [...vista.container.querySelectorAll(".leaflet-control"), ...vista.obstaculos()]
      .filter((elemento) => elemento?.offsetParent)
      .map((elemento) => {
        const r = elemento.getBoundingClientRect();
        return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      });
    const ocupado = [...controles, ...marcas.map((marca) => ({ x: marca.ponto.x - marca.s / 2, y: marca.ponto.y - marca.s / 2, w: marca.s, h: marca.s }))];
    for (const marca of [...marcas].sort((a, b) => b.prioridade - a.prioridade)) {
      const largura = larguraDoRotulo(marca.rotulo);
      const cabe = (caixa) => caixa.x >= 4 && caixa.y >= 4 && caixa.x + caixa.w <= tela.x - 4 && caixa.y + caixa.h <= tela.y - 4
        && !ocupado.some((outra) => sobrepoe(caixa, outra));
      marca.lado = ["right", "left", "bottom", "top"].find((lado) => cabe(caixaDoRotulo(marca.ponto, marca.s, largura, lado))) || null;
      if (marca.lado) ocupado.push(caixaDoRotulo(marca.ponto, marca.s, largura, marca.lado));
    }
  }

  function desenharMarcas(vista, lugares) {
    vista.camada.clearLayers();
    const itens = [...lugares].map(([lugarId, ids]) => ({
      lugarId, ids, ponto: vista.map.latLngToContainerPoint(lugaresDeNascimento[lugarId].coord),
    }));
    const grupos = [];
    for (const item of itens) {
      const grupo = grupos.find((outros) => outros.some((outro) => outro.ponto.distanceTo(item.ponto) < DISTANCIA_GRUPO));
      if (grupo) grupo.push(item);
      else grupos.push([item]);
    }
    const marcas = grupos.map((grupo) => (grupo.length === 1 ? marcaDeLugar(grupo[0], vista) : marcaDeGrupo(grupo, vista)));
    for (const marca of marcas) marca.ponto = vista.map.latLngToContainerPoint(marca.coord);
    posicionarRotulos(marcas, vista);
    for (const marca of marcas) {
      const icone = L.divIcon({
        className: "map-icon", html: marca.html,
        iconSize: [marca.s, marca.s], iconAnchor: [marca.s / 2, marca.s / 2], popupAnchor: [0, -marca.s / 2],
      });
      const marcador = vista.interativa
        ? L.marker(marca.coord, { icon: icone, keyboard: true, riseOnHover: true, title: marca.titulo })
        : L.marker(marca.coord, { icon: icone, keyboard: false, interactive: false });
      if (marca.lado) {
        marcador.bindTooltip(marca.rotulo, {
          permanent: true, direction: marca.lado, offset: OFFSET[marca.lado](marca.s / 2 + 3),
          className: "map-label", opacity: 1, interactive: false,
        });
      }
      marca.preparar(marcador);
      vista.camada.addLayer(marcador);
    }
  }

  const principal = {
    map, container, camada, interativa: true,
    obstaculos: () => [document.getElementById("mapa-italia")],
  };
  function desenhar() {
    marcadorDoLugar.clear();
    const lugares = lugaresVisiveis();
    desenharMarcas(principal, lugares);
    return lugares;
  }

  // ---------- painel lateral e lista de quem falta ----------

  function bolinha(ramo) {
    const ponto = make("i", "map-dot");
    ponto.style.setProperty("--pin", ramo ? `var(--ramo-${ramo})` : "var(--ink)");
    ponto.setAttribute("aria-hidden", "true");
    return ponto;
  }

  function desenharLegenda() {
    const alvo = document.getElementById("mapa-ramos");
    if (!alvo) return;
    for (const [ramo, info] of Object.entries(RAMOS)) {
      const item = make("li");
      const texto = make("span", "", info.nome);
      texto.append(make("small", "", info.papel));
      item.append(bolinha(ramo), texto);
      alvo.append(item);
    }
  }

  function focarLugar(lugarId) {
    const destino = L.latLng(lugaresDeNascimento[lugarId].coord);
    const zoom = Math.max(map.getZoom(), ZOOM_LUGAR);
    const abrir = () => {
      atualizar();
      marcadorDoLugar.get(lugarId)?.openPopup();
    };
    container.scrollIntoView({ block: "nearest", behavior: semMovimento ? "auto" : "smooth" });
    if (semMovimento || (map.getZoom() === zoom && map.getCenter().distanceTo(destino) < 30)) {
      map.setView(destino, zoom, { animate: false });
      abrir();
      return;
    }
    map.once("moveend", abrir);
    map.flyTo(destino, zoom, { duration: 0.8 });
  }

  function desenharListaDeLugares(lugares) {
    const alvo = document.getElementById("mapa-lugares");
    if (!alvo) return;
    const ordenados = [...lugares].sort(([, a], [, b]) => porRamoEAno(a[0], b[0]));
    alvo.replaceChildren(...ordenados.map(([lugarId, ids]) => {
      const lugar = lugaresDeNascimento[lugarId];
      const ramos = [...new Set(ids.map(ramoDe))];
      const botao = make("button", "map-place");
      botao.type = "button";
      const texto = make("span");
      texto.append(make("strong", "", lugar.nome), make("small", "", lugar.detalhe));
      const total = make("span", "map-count", String(ids.length));
      total.setAttribute("aria-label", plural(ids.length, "pessoa", "pessoas"));
      botao.append(bolinha(ramos.length === 1 ? ramos[0] : null), texto, total);
      botao.addEventListener("click", () => focarLugar(lugarId));
      return botao;
    }));
    const pessoasNoMapa = [...lugares.values()].reduce((soma, ids) => soma + ids.length, 0);
    const resumo = document.getElementById("mapa-resumo");
    if (resumo) resumo.textContent = `${plural(pessoasNoMapa, "pessoa", "pessoas")} em ${plural(lugares.size, "lugar", "lugares")}.`;
  }

  function desenharSemLugar() {
    const alvo = document.getElementById("mapa-sem-lugar");
    if (!alvo) return;
    const faltam = escopo().filter((id) => !nascimentos[id]).sort(porRamoEAno);
    const blocos = [];
    for (const ramo of Object.keys(RAMOS)) {
      const ids = faltam.filter((id) => ramoDe(id) === ramo);
      if (!ids.length) continue;
      const bloco = make("div", "map-missing-group");
      const titulo = make("p", "map-missing-title");
      titulo.append(bolinha(ramo), document.createTextNode(RAMOS[ramo].nome));
      const nomes = make("div", "related-people");
      for (const id of ids) {
        const botao = make("button", "", pessoas[id].nome);
        botao.type = "button";
        botao.dataset.pessoa = id;
        nomes.append(botao);
      }
      bloco.append(titulo, nomes);
      blocos.push(bloco);
    }
    alvo.replaceChildren(...blocos);
    const resumo = document.getElementById("mapa-sem-lugar-resumo");
    if (resumo) {
      const quem = comIrmaos ? plural(faltam.length, "pessoa", "pessoas") : plural(faltam.length, "antepassado", "antepassados");
      resumo.textContent = faltam.length
        ? `${quem} ainda sem lugar de nascimento documentado ou estimado. Selecione um nome para ver o que já se sabe.`
        : "Todas as pessoas desta seleção têm lugar de nascimento no mapa.";
    }
  }

  function atualizar() {
    const lugares = desenhar();
    desenharListaDeLugares(lugares);
    desenharSemLugar();
  }

  // ---------- alternância antepassados / com irmãos ----------

  const botaoDiretos = document.getElementById("mapa-diretos");
  const botaoTodos = document.getElementById("mapa-todos");
  function escolher(valor) {
    comIrmaos = valor;
    botaoDiretos?.setAttribute("aria-pressed", String(!valor));
    botaoTodos?.setAttribute("aria-pressed", String(valor));
    map.closePopup();
    atualizar();
  }
  botaoDiretos?.addEventListener("click", () => escolher(false));
  botaoTodos?.addEventListener("click", () => escolher(true));

  // ---------- Itália em miniatura ----------

  const caixaItalia = document.getElementById("mapa-italia");
  if (caixaItalia) {
    const italia = L.map(caixaItalia, {
      zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false,
      doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0.25,
    });
    L.tileLayer(TILES_OSM, { className: "map-tiles-suaves" }).addTo(italia);
    const enquadrarItalia = () => italia.fitBounds([[36.7, 6.7], [47.0, 18.4]]);
    enquadrarItalia();
    const quadro = L.rectangle(map.getBounds(), { color: "#284837", weight: 1.5, fillColor: "#284837", fillOpacity: 0.15, interactive: false }).addTo(italia);
    map.on("move", () => quadro.setBounds(map.getBounds()));
    new ResizeObserver(() => {
      if (!caixaItalia.clientWidth) return;
      italia.invalidateSize();
      enquadrarItalia();
    }).observe(caixaItalia);
  }

  // ---------- mapa da capa ----------
  // Vitrine sem interação no lugar da imagem do topo. Mostra os antepassados; o clique leva à seção completa.

  const caixaCapa = document.getElementById("mapa-capa");
  if (caixaCapa) {
    const capa = L.map(caixaCapa, {
      zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
      boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0.25,
      fadeAnimation: false, zoomAnimation: false, markerZoomAnimation: false,
    });
    capa.attributionControl.setPrefix(false).setPosition("bottomleft");
    L.tileLayer(TILES_OSM, { className: "map-tiles-suaves", attribution: atribuicaoOSM }).addTo(capa);
    const vistaCapa = {
      map: capa, container: caixaCapa, camada: L.layerGroup().addTo(capa), interativa: false,
      obstaculos: () => [caixaCapa.closest(".cover")?.querySelector(".cover-label")],
    };
    const desenharCapa = () => {
      if (!caixaCapa.clientWidth) return;
      capa.invalidateSize();
      capa.fitBounds(limitesTodos, { paddingTopLeft: [14, 22], paddingBottomRight: [70, 22] });
      desenharMarcas(vistaCapa, lugaresDe(diretos));
    };
    desenharCapa();
    new ResizeObserver(desenharCapa).observe(caixaCapa);
  }

  desenharLegenda();
  atualizar();
  map.on("zoomend", desenhar);
})();
