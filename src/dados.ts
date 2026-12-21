import type { Transacao } from "./tipos.js";

// Por enquanto os dados ficam na memória: se o servidor reiniciar, voltam a ser estes.
// Na etapa 3 isso vai para o MySQL.
export const transacoes: Transacao[] = [
  { id: 1, descricao: "Salário", valor: 3000, tipo: "receita", categoria: "Trabalho", data: new Date("2026-12-05") },
  { id: 2, descricao: "Mercado", valor: 85.5, tipo: "despesa", categoria: "Alimentação", data: new Date("2026-12-07") },
  { id: 3, descricao: "Uber", valor: 40, tipo: "despesa", categoria: "Transporte", data: new Date("2026-12-08") },
  { id: 4, descricao: "Freela", valor: 500, tipo: "receita", categoria: "Trabalho", data: new Date("2026-12-10") },
  { id: 5, descricao: "Pizza", valor: 60, tipo: "despesa", categoria: "Alimentação", data: new Date("2026-12-12") },
];

let ultimoId = transacoes.length;

export function gerarId(): number {
  ultimoId += 1;
  return ultimoId;
}
