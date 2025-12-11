import UserService from "./User.service.js";
import bycrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";

class AuthService {
  async registerUser({ username, password }) {
    // Lógica para registrar um novo usuário

    const user_exist = await UserService.getUserByUsername(username);
    if (user_exist) {
      throw new Error("Username already exists");
    }

    const novoUsuario = await UserService.createUser({ username, password });
    return novoUsuario;
  }

  async loginUser({ username, password }) {
    const user_exist = await UserService.getUserByUsername(username);
    if (!user_exist) {
      throw new Error("Credenciais inválidas");
    }
    const match = await bycrypt.compare(password, user_exist.password);
    if (!match) {
      throw new Error("Credenciais inválidas");
    }
    const payload = { id: user_exist.id, username: user_exist.username };

    const token = jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.expriresIn,
    });

    return { token, user: payload };
  }
}
export default new AuthService();
