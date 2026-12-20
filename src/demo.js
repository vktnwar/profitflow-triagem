// Demonstração com conversas fictícias: npm run demo

import { criarTriagem } from "./triagem.js";
import { RegistroLeads } from "./registro.js";

const triagem = criarTriagem({ registro: new RegistroLeads("dados/leads-demo.json") });

const conversas = [
  { usuario: "@imobiliaria.exemplo", mensagem: "Oi, tenho uma imobiliária e perco lead porque demoro pra responder. Quanto custa automatizar?" },
  { usuario: "@clinica.exemplo", mensagem: "Olá! Como funciona para clínica? Quero reduzir falta na agenda." },
  { usuario: "@loja.exemplo", mensagem: "AUTOMATIZAR" },
  { usuario: "@escritorio.exemplo", mensagem: "Bom dia, vocês fazem relatório automático para escritório?" },
];

for (const conversa of conversas) {
  const r = triagem.processar(conversa);
  console.log("\n---");
  console.log(`${conversa.usuario}: ${conversa.mensagem}`);
  console.log(`[classificação] assunto=${r.assunto} segmento=${r.segmento} humano=${r.precisaHumano}`);
  console.log(`[primeira resposta] ${r.resposta}`);
  console.log(`[handoff] ${r.handoff}`);
}

console.log("\nFila do humano:", triagem.registro.filaHumano().length, "lead(s) aguardando");
