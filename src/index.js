// Webhook de entrada SIMULADO (servidor HTTP sem dependências).
// Em produção, este endpoint receberia o webhook do provedor de mensagens
// (Instagram/WhatsApp via plataforma oficial) e a resposta seria enviada
// pela API do canal. Aqui, nada é conectado a conta real.
//
// Uso: npm start  ->  POST http://localhost:3000/webhook
// Corpo: { "usuario": "@empresa.exemplo", "mensagem": "Oi, quanto custa?" }

import { createServer } from "node:http";
import { criarTriagem } from "./triagem.js";

const triagem = criarTriagem();
const porta = process.env.PORT || 3000;

const servidor = createServer((req, res) => {
  if (req.method === "POST" && req.url === "/webhook") {
    let corpo = "";
    req.on("data", (parte) => (corpo += parte));
    req.on("end", () => {
      try {
        const { usuario = "@desconhecido", mensagem = "" } = JSON.parse(corpo || "{}");
        const resultado = triagem.processar({ usuario, mensagem });
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(resultado, null, 2));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ erro: "JSON inválido" }));
      }
    });
    return;
  }
  if (req.method === "GET" && req.url === "/fila-humano") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(triagem.registro.filaHumano(), null, 2));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ erro: "rota não encontrada" }));
});

servidor.listen(porta, () => {
  console.log(`Triagem que responde ouvindo em http://localhost:${porta}`);
  console.log("POST /webhook  |  GET /fila-humano");
});
