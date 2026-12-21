import type { Transacao } from "./tipos.js";

// EXEMPLO PRONTO: soma o valor de todas as receitas.
// Repare no ": number" depois dos parênteses: é o tipo do valor que a função devolve.
export function totalReceitas(transacoes: Transacao[]): number {
  return transacoes
    .filter((t) => t.tipo === "receita")
    .reduce((soma, t) => soma + t.valor, 0);
}

// EXERCÍCIO 1: devolva a soma de todas as despesas.
// Dica: é quase igual à função de cima.
export function totalDespesas(transacoes: Transacao[]): number {
  return transacoes
    .filter((t) => t.tipo === "despesa")
    .reduce((soma, t) => soma + t.valor, 0);
}

// EXERCÍCIO 2: devolva o saldo (receitas menos despesas).
// Dica: reaproveite as duas funções acima.
export function saldo(transacoes: Transacao[]): number {
  return totalReceitas(transacoes) - totalDespesas(transacoes);
}

// EXERCÍCIO 3 (desafio): devolva quanto foi gasto em cada categoria,
// considerando só as despesas. Exemplo de retorno:
//   { "Alimentação": 85.5, "Transporte": 40 }
// Dica: use um objeto vazio {} e vá somando dentro de um for...of.
export function despesasPorCategoria(
  transacoes: Transacao[],
): Record<string, number> {
  const despesas: Record<string, number> = {};
  for (const t of transacoes) {
    if (t.tipo === "despesa") {
      if (!despesas[t.categoria]) {
        despesas[t.categoria] = 0;
      }
      despesas[t.categoria] += t.valor;
    }
  }
  return despesas;
}
