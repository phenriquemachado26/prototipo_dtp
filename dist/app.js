"use strict";

const resolucoes = [
  { id: "resolucao-024-2026", numero: "024/2026", assunto: "Protocolos de atendimento ao cidadão", publicacao: "2026-11-18", descricao: "Estabelece orientações para o registro e o encaminhamento de solicitações aos canais de atendimento." },
  { id: "resolucao-013-2026", numero: "013/2026", assunto: "Capacitação em segurança pública", publicacao: "2026-08-12", descricao: "Define diretrizes para o planejamento de atividades de formação e atualização profissional." },
  { id: "resolucao-006-2026", numero: "006/2026", assunto: "Gestão de documentos administrativos", publicacao: "2026-03-25", descricao: "Disciplina o registro, a classificação e o encaminhamento de documentos administrativos." },
  { id: "resolucao-031-2025", numero: "031/2025", assunto: "Integração de informações operacionais", publicacao: "2025-11-07", descricao: "Estabelece orientações para o compartilhamento de informações entre unidades da Secretaria." },
  { id: "resolucao-015-2025", numero: "015/2025", assunto: "Comitê de acompanhamento de projetos", publicacao: "2025-06-17", descricao: "Descreve as atribuições e a composição do comitê responsável pelo acompanhamento de projetos institucionais." },
  { id: "resolucao-009-2024", numero: "009/2024", assunto: "Padronização de relatórios de atividades", publicacao: "2024-03-04", descricao: "Define o conteúdo mínimo dos relatórios de atividades das unidades administrativas." },
];

const convenios = [
  { id: "convenio-018-2026", numero: "018/2026", objeto: "Cooperação para ações de prevenção", tipo: "Municipal", municipio: "Campinas", assinatura: "2026-11-03", publicacao: "2026-11-10", inicio: "2026-11-10", encerramento: "2028-11-09" },
  { id: "convenio-011-2026", numero: "011/2026", objeto: "Modernização da infraestrutura de comunicação", tipo: "Federal", municipio: "São Paulo", assinatura: "2026-07-29", publicacao: "2026-08-05", inicio: "2026-08-15", encerramento: "2028-08-14" },
  { id: "convenio-004-2026", numero: "004/2026", objeto: "Formação de equipes de atendimento", tipo: "Estadual", municipio: "Santos", assinatura: "2026-03-02", publicacao: "2026-03-09", inicio: "2026-03-09", encerramento: "2027-03-08" },
  { id: "convenio-021-2025", numero: "021/2025", objeto: "Integração de centros de atendimento", tipo: "Municipal", municipio: "Sorocaba", assinatura: "2025-11-14", publicacao: "2025-11-21", inicio: "2025-12-01", encerramento: "2027-11-30" },
  { id: "convenio-008-2025", numero: "008/2025", objeto: "Capacitação em gestão de riscos", tipo: "Federal", municipio: "São Paulo", assinatura: "2025-05-28", publicacao: "2025-06-04", inicio: "2025-06-04", encerramento: "2026-06-03" },
  { id: "convenio-005-2024", numero: "005/2024", objeto: "Apoio ao planejamento integrado", tipo: "Estadual", municipio: "Ribeirão Preto", assinatura: "2024-02-26", publicacao: "2024-03-06", inicio: "2024-03-06", encerramento: "2026-03-05" },
];

const camposConvenio = {
  assinatura: "Data da assinatura",
  publicacao: "Data da publicação",
  inicio: "Início da vigência",
  encerramento: "Encerramento da vigência",
  tipo: "Tipo de ajuste",
  municipio: "Município",
};

const meses = Array.from({ length: 12 }, (_, index) => {
  const nome = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" }).format(Date.UTC(2026, index, 1));
  return nome.charAt(0).toUpperCase() + nome.slice(1);
});

function normalizar(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

function dataLegivel(data) {
  return data.split("-").reverse().join("/");
}

function elemento(tag, texto, classe) {
  const item = document.createElement(tag);
  if (texto) item.textContent = texto;
  if (classe) item.className = classe;
  return item;
}

function dataHtml(data) {
  const item = elemento("time", dataLegivel(data));
  item.dateTime = data;
  return item;
}

function cartao(registro, convenio) {
  const item = elemento("article", "", "record");
  const titulo = `${convenio ? "Convênio" : "Resolução SSP"} nº ${registro.numero}`;
  const cabecalho = elemento("div");
  const nome = elemento("h3", titulo);
  nome.id = registro.id;
  item.setAttribute("aria-labelledby", nome.id);
  cabecalho.append(nome, elemento("p", convenio ? registro.objeto : registro.assunto));

  const pdf = elemento("a", "Abrir PDF", "pdf-link");
  pdf.href = `pdf/${registro.id}.pdf`;
  pdf.target = "_blank";
  pdf.rel = "noopener";
  pdf.setAttribute("aria-label", `Abrir PDF de exemplo: ${titulo} (nova aba)`);
  item.append(cabecalho, pdf);

  if (convenio) {
    const detalhes = elemento("dl", "", "record-details");
    for (const [campo, rotulo] of Object.entries(camposConvenio)) {
      const grupo = elemento("div");
      const valor = elemento("dd");
      valor.append(/^\d{4}-/.test(registro[campo]) ? dataHtml(registro[campo]) : registro[campo]);
      grupo.append(elemento("dt", rotulo), valor);
      detalhes.append(grupo);
    }
    item.append(detalhes);
  } else {
    const publicacao = elemento("p", "Publicação em ", "published");
    publicacao.append(dataHtml(registro.publicacao));
    cabecalho.append(publicacao, elemento("p", registro.descricao, "description"));
  }
  return item;
}

function filtrar(registros, filtros) {
  const termos = normalizar(filtros.termo).trim().split(/\s+/).filter(Boolean);
  return registros.filter(registro => {
    const [ano, mes] = registro[filtros.data].split("-");
    const texto = normalizar([registro.numero, registro.assunto, registro.descricao, registro.objeto, registro.municipio].join(" "));
    const [numero, anoRegistro] = registro.numero.split("/");
    return termos.every(termo => {
      if (/^\d+\/\d{4}$/.test(termo)) {
        const [numeroBusca, anoBusca] = termo.split("/");
        return Number(numeroBusca) === Number(numero) && anoBusca === anoRegistro;
      }
      return texto.includes(termo);
    })
      && (!filtros.ano || filtros.ano === ano)
      && (!filtros.mes || filtros.mes === mes)
      && (!filtros.tipo || filtros.tipo === registro.tipo)
      && (!filtros.municipio || filtros.municipio === registro.municipio);
  }).sort((a, b) => b[filtros.data].localeCompare(a[filtros.data]));
}

function montarConsulta(painel, registros, convenio) {
  painel.append(document.querySelector("#consulta-modelo").content.cloneNode(true));
  const form = painel.querySelector("form");
  const campos = form.elements;
  campos.termo.placeholder = convenio ? "Buscar convênios..." : "Buscar resoluções...";
  campos.termo.setAttribute("aria-label", convenio
    ? "Buscar convênios por número, objeto ou município"
    : "Buscar resoluções por número, assunto ou palavra-chave");

  if (convenio) {
    form.classList.add("agreement-filters");
    painel.querySelector(".year-label").textContent = "Ano";
    painel.querySelector(".month-label").textContent = "Mês";
    const municipios = [...new Set(registros.map(registro => registro.municipio))];
    municipios.sort((a, b) => a.localeCompare(b, "pt-BR"));
    municipios.forEach(nome => campos.municipio.add(new Option(nome, nome)));
  } else {
    form.querySelectorAll(".agreement-field").forEach(campo => campo.remove());
  }

  meses.forEach((nome, index) => campos.mes.add(new Option(nome, String(index + 1).padStart(2, "0"))));

  function atualizarAnos() {
    const data = convenio ? campos.data.value : "publicacao";
    const anoAnterior = campos.ano.value;
    const anos = [...new Set(registros.map(registro => registro[data].slice(0, 4)))].sort().reverse();
    campos.ano.replaceChildren(new Option("Todos os anos", ""), ...anos.map(ano => new Option(ano, ano)));
    if (anos.includes(anoAnterior)) campos.ano.value = anoAnterior;
  }

  function buscar() {
    const filtros = Object.fromEntries(new FormData(form));
    filtros.data ??= "publicacao";
    const encontrados = filtrar(registros, filtros);
    const resultados = painel.querySelector(".results");
    resultados.replaceChildren(...encontrados.map(registro => cartao(registro, convenio)));
    if (!encontrados.length) {
      resultados.append(elemento("p", "Nenhum resultado encontrado. Revise os filtros ou limpe a busca.", "empty"));
    }
    painel.querySelector(".result-count").textContent = encontrados.length === 1
      ? "1 resultado" : `${encontrados.length} resultados`;
  }

  form.addEventListener("change", evento => {
    if (evento.target.tagName !== "SELECT") return;
    if (evento.target === campos.data) atualizarAnos();
    buscar();
  });
  form.addEventListener("submit", evento => {
    evento.preventDefault();
    buscar();
  });
  form.addEventListener("reset", () => {
    setTimeout(() => {
      atualizarAnos();
      buscar();
    }, 0);
  });
  atualizarAnos();
  buscar();
}

const abas = [...document.querySelectorAll('[role="tab"]')];
const paineis = abas.map(aba => document.getElementById(aba.getAttribute("aria-controls")));
montarConsulta(paineis[0], resolucoes, false);
montarConsulta(paineis[1], convenios, true);

function selecionarAba(indice) {
  abas.forEach((aba, atual) => {
    const selecionada = atual === indice;
    aba.setAttribute("aria-selected", String(selecionada));
    aba.tabIndex = selecionada ? 0 : -1;
    paineis[atual].hidden = !selecionada;
  });
}

abas.forEach((aba, indice) => {
  aba.addEventListener("click", () => selecionarAba(indice));
  aba.addEventListener("keydown", evento => {
    const destinos = { ArrowLeft: (indice + abas.length - 1) % abas.length, ArrowRight: (indice + 1) % abas.length, Home: 0, End: abas.length - 1 };
    if (!Object.hasOwn(destinos, evento.key)) return;
    evento.preventDefault();
    selecionarAba(destinos[evento.key]);
    abas[destinos[evento.key]].focus();
  });
});

const menus = [...document.querySelectorAll(".portal-nav details")];
for (const menu of menus) {
  const links = document.querySelectorAll(`[data-footer-group="${menu.dataset.menu}"] li`);
  const lista = menu.querySelector("ul");
  for (const link of links) {
    if (!link.querySelector("[aria-current]")) lista.append(link.cloneNode(true));
  }
  lista.addEventListener("click", evento => {
    if (evento.target.closest("a")) menu.open = false;
  });
  menu.addEventListener("keydown", evento => {
    if (evento.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
}
document.addEventListener("click", evento => {
  for (const menu of menus) {
    if (menu.open && !menu.contains(evento.target)) menu.open = false;
  }
});

const controlesFonte = [...document.querySelectorAll("[data-font-change]")];
let tamanhoFonte = 100;
for (const controle of controlesFonte) {
  controle.addEventListener("click", () => {
    tamanhoFonte += 6.25 * Number(controle.dataset.fontChange);
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
    controlesFonte[0].disabled = tamanhoFonte === 131.25;
    controlesFonte[1].disabled = tamanhoFonte === 87.5;
  });
}

const contraste = document.querySelector("#contraste");
contraste.addEventListener("click", () => {
  const ativo = document.documentElement.classList.toggle("high-contrast");
  contraste.setAttribute("aria-pressed", String(ativo));
});
