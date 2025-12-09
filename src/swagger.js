import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Animais",
      version: "1.0.0",
      description: "Documentação OpenAPI da API de animais"
    }
  },
  apis: [
    "./routes/*.js",   // busca documentação nas rotas
    "./**/*.js"        // busca em outros arquivos também
  ]
};

const swaggerSpec = swaggerJSDoc(options);

export default function setupSwagger(app) {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/docs.json", (req, res) => res.json(swaggerSpec));
}
