import express from "express";
import dotenv from "dotenv";
import setupSwagger from "./swagger.js"; // importa o setup do Swagger

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
  res.send("API Animais está rodando 🚀");
});

// Swagger
setupSwagger(app);

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Swagger disponível em http://localhost:${PORT}/docs`);
});
