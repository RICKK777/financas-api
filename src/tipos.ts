// Um "type" descreve o formato de um dado.
// O TypeScript usa isso para avisar, ANTES de rodar, quando você erra algo.

// Uma transação só pode ser de um desses dois tipos (isso se chama "union type").
export type TipoTransacao = "receita" | "despesa";

export type Transacao = {
  id: number;
  descricao: string;
  valor: number; // sempre positivo; o "tipo" diz se entra ou sai dinheiro
  tipo: TipoTransacao;
  categoria: string;
  data: Date;
};
