const express = require("express");

const app = express();
app.use(express.json());

// rota webhook
app.post("/webhook/payment", (req, res) => {
  const { event } = req.body;

  console.log(`Evento recebido: ${event}`);

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});