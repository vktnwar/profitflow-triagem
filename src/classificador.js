// Classificador por regras: assunto + segmento, sem IA e sem custo por mensagem.
// Em produção, estas regras podem ser trocadas por um modelo de linguagem,
// mas a estrutura (classificar -> responder -> registrar -> handoff) é a mesma.

const ASSUNTOS = [
  {
    assunto: "preco",
    palavras: ["preço", "preco", "valor", "quanto custa", "quanto é", "orçamento", "orcamento", "investimento"],
  },
  {
    assunto: "prazo",
    palavras: ["prazo", "quanto tempo", "quando fica pronto", "demora", "urgente", "urgência"],
  },
  {
    assunto: "como_funciona",
    palavras: ["como funciona", "como é", "o que vocês fazem", "o que voces fazem", "serviço", "servico"],
  },
  {
    assunto: "quero_contratar",
    palavras: ["quero contratar", "quero fechar", "vamos começar", "vamos comecar", "automatizar", "tenho interesse"],
  },
  {
    assunto: "suporte",
    palavras: ["não funciona", "nao funciona", "erro", "problema", "parou", "ajuda"],
  },
  {
    assunto: "saudacao",
    palavras: ["oi", "olá", "ola", "bom dia", "boa tarde", "boa noite", "opa"],
  },
];

const SEGMENTOS = [
  { segmento: "imobiliaria", palavras: ["imobiliária", "imobiliaria", "corretor", "imóvel", "imovel", "aluguel", "venda de imóvel"] },
  { segmento: "clinica", palavras: ["clínica", "clinica", "consultório", "consultorio", "paciente", "agenda", "odonto", "estética", "estetica"] },
  { segmento: "ecommerce", palavras: ["loja", "e-commerce", "ecommerce", "pedido", "venda online", "marketplace"] },
  { segmento: "agencia", palavras: ["agência", "agencia", "marketing", "clientes da agência"] },
  { segmento: "escritorio", palavras: ["escritório", "escritorio", "advocacia", "contabilidade", "relatório", "relatorio"] },
  { segmento: "curso", palavras: ["curso", "escola", "aluno", "lançamento", "lancamento", "infoproduto"] },
];

function normalizar(texto) {
  return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function classificar(mensagem) {
  const texto = normalizar(mensagem);
  let assunto = "outro";
  for (const regra of ASSUNTOS) {
    if (regra.palavras.some((p) => texto.includes(normalizar(p)))) {
      assunto = regra.assunto;
      break;
    }
  }
  let segmento = "nao_identificado";
  for (const regra of SEGMENTOS) {
    if (regra.palavras.some((p) => texto.includes(normalizar(p)))) {
      segmento = regra.segmento;
      break;
    }
  }
  // Precisa de humano quando quer contratar, pede preço/prazo ou é suporte.
  const precisaHumano = ["preco", "prazo", "quero_contratar", "suporte"].includes(assunto);
  return { assunto, segmento, precisaHumano };
}
