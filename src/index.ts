import { app } from "./app.js";

const PORTA = 3333;

app
  .listen({ port: PORTA })
  .then(() => console.log(`Servidor rodando em http://localhost:${PORTA}`))
  .catch((erro) => {
    app.log.error(erro);
    process.exit(1);
  });
