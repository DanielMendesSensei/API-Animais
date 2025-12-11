import express from "express";
import dotenv from "dotenv";
import setupSwagger from "./swagger.js";
import { prisma } from "./config/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Função de teste de conexão com o banco de dados
async function testDatabaseConnection() {
  try {
    await prisma.$connect();
    console.log('✅ Conexão com o banco de dados estabelecida');
  } catch (error) {
    console.error('❌ Erro ao conectar com o banco:', error);
  }
}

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
  testDatabaseConnection();
});

// Desconecta do Prisma quando o servidor é encerrado
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});