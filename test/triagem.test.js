import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { classificar } from "../src/classificador.js";
import { criarTriagem } from "../src/triagem.js";
import { RegistroLeads } from "../src/registro.js";

function triagemTemporaria() {
  const dir = mkdtempSync(join(tmpdir(), "triagem-"));
  return criarTriagem({ registro: new RegistroLeads(join(dir, "leads.json")) });
}

test("classifica preço e segmento imobiliária", () => {
  const r = classificar("Tenho uma imobiliária, quanto custa automatizar o atendimento?");
  assert.equal(r.assunto, "preco");
  assert.equal(r.segmento, "imobiliaria");
  assert.equal(r.precisaHumano, true);
});

test("resposta de preço nunca passa valor", () => {
  const t = triagemTemporaria();
  const r = t.processar({ usuario: "@x", mensagem: "Quanto custa?" });
  assert.doesNotMatch(r.resposta, /R\$|\d{3,}/);
  assert.match(r.resposta, /equipe/);
});

test("resposta de prazo nunca promete prazo", () => {
  const t = triagemTemporaria();
  const r = t.processar({ usuario: "@x", mensagem: "Em quanto tempo fica pronto?" });
  assert.doesNotMatch(r.resposta, /\d+\s*dias/);
  assert.equal(r.precisaHumano, true);
});

test("palavra AUTOMATIZAR entra como quero_contratar e vai para humano", () => {
  const t = triagemTemporaria();
  const r = t.processar({ usuario: "@loja", mensagem: "AUTOMATIZAR" });
  assert.equal(r.assunto, "quero_contratar");
  assert.equal(t.registro.filaHumano().length, 1);
});

test("saudação responde sem precisar de humano e registra o lead", () => {
  const t = triagemTemporaria();
  const r = t.processar({ usuario: "@y", mensagem: "Oi, bom dia!" });
  assert.equal(r.assunto, "saudacao");
  assert.equal(r.precisaHumano, false);
  assert.equal(t.registro.leads.length, 1);
  assert.equal(t.registro.leads[0].status, "em_triagem");
});

test("segmento clínica é identificado", () => {
  const r = classificar("Trabalho numa clínica e quero lembrete de agenda para paciente");
  assert.equal(r.segmento, "clinica");
});
