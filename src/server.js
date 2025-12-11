import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { corsOptions } from "./config/cors.js";
import prisma from "./config/prisma.js";
import helmet from "helmet";
import router from "./routes/index.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());

app.use("/api", router);

app.get("/test-connection", async (req, res) => {
  const isConnected = await testDatabaseConnection();
  if (isConnected) {
    res
      .status(200)
      .json({ message: "Conexão com o banco de dados bem-sucedida." });
  } else {
    res.status(500).json({ message: "Falha na conexão com o banco de dados." });
  }
});

// Teste de conexão com o banco de dados usando Prisma
async function testDatabaseConnection() {
  try {
    await prisma.$connect();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");
    return true;
  } catch (error) {
    console.error("Erro ao conectar ao banco de dados:", error);
    return false;
  }
}

// Inicia o servidor
app.listen(PORT, async () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Enviroment: ${process.env.NODE_ENV}`);
  await testDatabaseConnection();
});
