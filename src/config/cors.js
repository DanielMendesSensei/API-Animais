export const corsOptions = {
  origin: ["http://localhost:3000", "http://localhost:5500"], // Permitir todas as origens
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // Métodos permitidos
  allowedHeaders: ["Content-Type", "Authorization"], // Cabeçalhos permitidos
};
