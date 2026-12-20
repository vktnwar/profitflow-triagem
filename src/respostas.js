// Respostas-modelo da primeira resposta automática.
// Regras da casa (ProfitFlow):
// - NUNCA passar valores, preços ou condições comerciais no direct.
// - NUNCA prometer prazo ou resultado.
// - Sempre deixar claro que uma pessoa da equipe continua a conversa.

const SEGMENTO_ROTULO = {
  imobiliaria: "imobiliárias",
  clinica: "clínicas",
  ecommerce: "lojas e e-commerces",
  agencia: "agências",
  escritorio: "escritórios",
  curso: "cursos e escolas",
};

export function primeiraResposta({ assunto, segmento }) {
  const nicho = SEGMENTO_ROTULO[segmento];
  switch (assunto) {
    case "preco":
      return (
        "Oi! Obrigado pelo contato. O investimento depende do processo que você quer automatizar, " +
        "então a gente monta uma proposta sob medida depois de entender seu caso. " +
        "Uma pessoa da nossa equipe já continua a conversa por aqui para mapear isso com você. " +
        "Para adiantar: qual tarefa manual mais toma tempo da sua equipe hoje?"
      );
    case "prazo":
      return (
        "Oi! O prazo depende do escopo da automação, e a gente só confirma depois de mapear o processo, " +
        "para não prometer o que não dá para cumprir. Uma pessoa da equipe continua por aqui. " +
        "Me conta rapidinho o que você quer automatizar?"
      );
    case "quero_contratar":
      return (
        "Que bom! Obrigado pelo interesse. Uma pessoa da nossa equipe assume a conversa agora para entender " +
        "seu processo e montar a proposta. Para adiantar: qual é o seu segmento e o que você quer automatizar?"
      );
    case "suporte":
      return (
        "Oi! Sinto muito pelo transtorno. Já registrei sua mensagem e uma pessoa da equipe vai te atender por aqui. " +
        "Se puder, me conta o que aconteceu e desde quando."
      );
    case "como_funciona":
      return (
        "Oi! A ProfitFlow automatiza o trabalho manual da sua empresa: atendimento inicial, " +
        "qualificação de leads, registros e relatórios, com escopo fechado. " +
        (nicho ? `Temos fluxos pensados para ${nicho}. ` : "") +
        "Uma pessoa da equipe continua a conversa. Qual processo você quer tirar do manual?"
      );
    case "saudacao":
      return (
        "Oi! Bem-vindo(a) à ProfitFlow. Automatizamos o trabalho manual da sua empresa. " +
        "Me conta: qual tarefa repetitiva mais consome o tempo da sua equipe hoje?"
      );
    default:
      return (
        "Oi! Obrigado pela mensagem. Já registrei aqui e uma pessoa da nossa equipe continua a conversa. " +
        "Para adiantar, me conta qual processo você quer automatizar?"
      );
  }
}
