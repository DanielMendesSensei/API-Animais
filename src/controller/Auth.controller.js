import AuthService from "../service/Auth.service.js";

class AuthController {
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: "Credienciais inválidas" });
      }

      const result = await AuthService.loginUser({ username, password });
      res.cookie("token", result.token, {
        httpOnly: true, // Torna o cookie acessível apenas pelo protocolo HTTP
        secure: process.env.NODE_ENV === "production", // Garante que o cookie seja enviado apenas em conexões seguras (HTTPS) em produção
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  async register(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: "Credienciais inválidas" });
      }

      const novoUsuario = await AuthService.registerUser({
        username,
        password,
      });

      res.status(201).json(novoUsuario);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

export default new AuthController();
