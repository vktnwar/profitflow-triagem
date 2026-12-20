// Registro de leads em arquivo JSON + fila de handoff humano.
// Em produção, troque o arquivo por CRM/planilha/banco; a interface é a mesma.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

export class RegistroLeads {
  constructor(caminho = "dados/leads.json") {
    this.caminho = caminho;
    this.leads = [];
    if (existsSync(caminho)) {
      try {
        this.leads = JSON.parse(readFileSync(caminho, "utf8"));
      } catch {
        this.leads = [];
      }
    }
  }

  registrar(lead) {
    const registro = {
      id: this.leads.length + 1,
      recebidoEm: new Date().toISOString(),
      status: lead.precisaHumano ? "aguardando_humano" : "em_triagem",
      ...lead,
    };
    this.leads.push(registro);
    this.salvar();
    return registro;
  }

  filaHumano() {
    return this.leads.filter((l) => l.status === "aguardando_humano");
  }

  salvar() {
    mkdirSync(dirname(this.caminho), { recursive: true });
    writeFileSync(this.caminho, JSON.stringify(this.leads, null, 2));
  }
}
