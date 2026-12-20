# Triagem que responde — ProfitFlow

Projeto demonstrável de automação de atendimento inicial no Instagram, da **ProfitFlow** (@profitflowbr): *automatizo o trabalho manual da sua empresa*.

> ⚠️ Projeto de demonstração, com dados fictícios. Nada aqui está conectado a uma conta real e nenhuma mensagem real é enviada. Em produção, o webhook seria ligado ao provedor oficial do canal e a resposta sairia pela API da plataforma.

## O problema

Quem chega pelo anúncio ou pelo perfil manda mensagem e espera. Se a primeira resposta demora, o lead esfria e procura o concorrente. Ao mesmo tempo, responder tudo na mão consome o dia de quem deveria estar vendendo e entregando.

A triagem automática resolve a primeira camada: recebe, entende o assunto, acolhe, registra e chama uma pessoa só quando a conversa pede julgamento humano.

## Como funciona

```text
Mensagem no direct
        │
        ▼
┌───────────────────┐
│  Classificador    │  assunto (preço, prazo, contratar, suporte...)
│  por regras       │  segmento (imobiliária, clínica, loja...)
└─────────┬─────────┘
          ▼
┌───────────────────┐
│  Primeira         │  acolhe, faz a pergunta certa e avisa que
│  resposta         │  uma pessoa da equipe continua a conversa
└─────────┬─────────┘
          ▼
┌───────────────────┐
│  Registro do lead │  arquivo JSON (em produção: CRM/planilha)
└─────────┬─────────┘
          ▼
   Precisa de humano?
   ├─ Sim → fila de handoff (preço, prazo, contratar, suporte)
   └─ Não → segue em triagem automática
```

### Regras da casa

- **Nunca passa valores** no direct: investimento só na proposta, depois de mapear o processo.
- **Nunca promete prazo ou resultado** antes de entender o escopo.
- **Sempre deixa claro** que uma pessoa da equipe continua a conversa. A automação é o porteiro; quem qualifica e fecha é humano.

## Como rodar

Requer Node.js 18 ou superior. Sem dependências externas.

```bash
npm run demo   # conversas fictícias no terminal
npm test       # testes automatizados
npm start      # webhook simulado em http://localhost:3000
```

Com o servidor no ar:

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{"usuario":"@imobiliaria.exemplo","mensagem":"Oi, quanto custa automatizar?"}'

curl http://localhost:3000/fila-humano
```

## Exemplo de conversa (fictícia)

**Lead:** "Oi, tenho uma imobiliária e perco lead porque demoro pra responder. Quanto custa automatizar?"

**Classificação:** assunto `preco` · segmento `imobiliaria` · precisa de humano: sim

**Primeira resposta automática:** "Oi! Obrigado pelo contato. O investimento depende do processo que você quer automatizar, então a gente monta uma proposta sob medida depois de entender seu caso. Uma pessoa da nossa equipe já continua a conversa por aqui para mapear isso com você. Para adiantar: qual tarefa manual mais toma tempo da sua equipe hoje?"

**Handoff:** lead registrado e colocado na fila; a equipe continua a qualificação.

## Estrutura

```text
src/
  classificador.js  regras de assunto e segmento
  respostas.js      respostas-modelo (sem valores, sem promessas)
  registro.js       registro de leads em JSON + fila de handoff
  triagem.js        núcleo: classifica, responde, registra, encaminha
  index.js          webhook HTTP simulado (sem dependências)
  demo.js           demonstração com conversas fictícias
test/
  triagem.test.js   testes das regras da casa
```

## Tecnologias

Node.js (ES modules), HTTP nativo, testes com `node:test`. Em produção, o mesmo desenho roda com n8n, Python ou APIs, ligado ao CRM do cliente.

## Quer isso na sua empresa?

A ProfitFlow automatiza atendimento, leads e relatórios com escopo fechado e entrega remota. Chama no direct do Instagram **@profitflowbr** com a palavra **AUTOMATIZAR** — e sim, a primeira resposta pode ser esta triagem funcionando. 😉
