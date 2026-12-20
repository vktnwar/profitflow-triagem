// Núcleo da triagem: recebe uma mensagem, classifica, responde,
// registra o lead e, quando precisa, coloca na fila do humano.

import { classificar } from "./classificador.js";
import { primeiraResposta } from "./respostas.js";
import { RegistroLeads } from "./registro.js";

export function criarTriagem({ registro = new RegistroLeads() } = {}) {
  return {
    registro,
    processar({ usuario, mensagem, canal = "instagram" }) {
      const { assunto, segmento, precisaHumano } = classificar(mensagem);
      const resposta = primeiraResposta({ assunto, segmento });
      const lead = registro.registrar({
        usuario,
        canal,
        mensagem,
        assunto,
        segmento,
        precisaHumano,
        primeiraResposta: resposta,
      });
      return {
        leadId: lead.id,
        assunto,
        segmento,
        precisaHumano,
        resposta,
        handoff: precisaHumano
          ? "Lead na fila: uma pessoa da equipe continua a conversa."
          : "Triagem automática concluída; aguardando retorno do lead.",
      };
    },
  };
}
