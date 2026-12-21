import Fastify from "fastify";
import { z, ZodError } from "zod";
import { transacoes, gerarId } from "./dados.js";
import {
  totalReceitas,
  totalDespesas,
  saldo,
  despesasPorCategoria,
} from "./financas.js";

export const app = Fastify({ logger: true });

// Se o Zod recusar os dados de uma requisição, respondemos 400 (Bad Request)
// com a lista do que veio errado, em vez de derrubar a requisição com erro 500.
app.setErrorHandler((erro, request, reply) => {
  if (erro instanceof ZodError) {
    return reply.status(400).send({ erro: "Dados inválidos", detalhes: erro.issues });
  }
  request.log.error(erro);
  return reply.status(500).send({ erro: "Erro interno" });
});

// ---------- ROTAS PRONTAS (leia com calma) ----------
const filtroSchema = z.object({
  tipo: z.enum(["receita", "despesa"]).optional(),
});


// GET /transacoes: lista todas as transações
app.get("/transacoes", async (request) => {
  const { tipo } = filtroSchema.parse(request.query);

  if (tipo === undefined) {
    return transacoes;
  }

  return transacoes.filter((t) => t.tipo === tipo);
});

// GET /resumo: usa as funções que você escreveu na etapa 1
app.get("/resumo", async () => {
  return {
    receitas: totalReceitas(transacoes),
    despesas: totalDespesas(transacoes),
    saldo: saldo(transacoes),
    porCategoria: despesasPorCategoria(transacoes),
  };
});

// O "schema" do Zod descreve o que o corpo (body) do POST precisa ter.
// Qualquer coisa fora disso é recusada antes de chegar na nossa lógica.
const novaTransacaoSchema = z.object({
  descricao: z.string().min(1),
  valor: z.number().positive(),
  tipo: z.enum(["receita", "despesa"]),
  categoria: z.string().min(1),
  data: z.coerce.date(), // aceita texto tipo "2026-12-20" e transforma em Date
});

// POST /transacoes: cria uma transação nova
app.post("/transacoes", async (request, reply) => {
  const dados = novaTransacaoSchema.parse(request.body); // valida (ou lança ZodError)
  const nova = { id: gerarId(), ...dados };
  transacoes.push(nova);
  return reply.status(201).send(nova); // 201 = Created
});

// ---------- EXERCÍCIOS ----------

// O ":id" na rota é um parâmetro: em /transacoes/3, o id é "3".
// Ele sempre chega como texto, por isso o z.coerce.number() converte para número.
const paramsComIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// EXERCÍCIO 1: GET /transacoes/:id
// Devolva a transação com esse id.
// Se não existir, responda 404 com { erro: "Transação não encontrada" }.
// Dica: transacoes.find(...)
app.get("/transacoes/:id", async (request, reply) => {
  const { id } = paramsComIdSchema.parse(request.params);
  const transacao = transacoes.find((t) => t.id === id);
  if (!transacao) {
    return reply.status(404).send({ erro: "Transação não encontrada" });
  }
  return transacao;
});

// EXERCÍCIO 2: DELETE /transacoes/:id
// Remova a transação com esse id e responda 204 (No Content) sem corpo: reply.status(204).send()
// Se não existir, responda 404 como no exercício 1.
// Dica: transacoes.findIndex(...) e transacoes.splice(indice, 1)
app.delete("/transacoes/:id", async (request, reply) => {
  const { id } = paramsComIdSchema.parse(request.params);
const findIndex = transacoes.findIndex((t) => t.id === id);
  if (findIndex === -1) {
    return reply.status(404).send({ erro: "Transação não encontrada" });
  }
  transacoes.splice(findIndex, 1);
  return reply.status(204).send();
});

// EXERCÍCIO 3 (desafio): filtro na listagem
// Faça o GET /transacoes aceitar ?tipo=receita ou ?tipo=despesa
// (ex.: /transacoes?tipo=despesa devolve só as despesas; sem ?tipo, devolve todas).
// Dica: crie um schema com z.object({ tipo: z.enum([...]).optional() })
// e valide request.query dentro da rota GET /transacoes lá de cima.
