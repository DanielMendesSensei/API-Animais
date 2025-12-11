import bycrypt from "bcryptjs";
import prisma from "../config/prisma.js";
class UserService {
  async createUser({ username, password, userType }) {
    const salt = bycrypt.genSaltSync(10);
    const hashedPassword = bycrypt.hashSync(password, salt);

    const userData = {
      username,
      password: hashedPassword,
      user_type: userType,
    };

    // Lógica para criar um novo usuário
    const novoUsuario = await prisma.user.create({
      data: userData,
    });
    return novoUsuario;
  }

  async getUserById(userId) {
    // Lógica para obter um usuário pelo ID
    const usuario = await prisma.user.findUnique({
      where: { id: userId },
    });
    return usuario;
  }

  async getUserByUsername(username) {
    // Lógica para obter um usuário pelo nome de usuário
    const usuario = await prisma.user.findUnique({
      where: { username },
    });
    return usuario;
  }

  async updateUser(userId, { username, password }) {
    const salt = bycrypt.genSaltSync(10);
    const hashedPassword = bycrypt.hashSync(password, salt);

    const userData = { username, password: hashedPassword };
    // Lógica para atualizar um usuário existente
    const usuarioAtualizado = await prisma.user.update({
      where: { id: userId },
      data: userData,
    });
    return usuarioAtualizado;
  }

  async getAllUsers() {
    // Lógica para listar todos os usuários
    const usuarios = await prisma.user.findMany();
    console.log("Usuários encontrados:", usuarios);
    return usuarios;
  }

  async deleteUser(userId) {
    // Lógica para deletar um usuário
    const usuarioDeletado = await prisma.user.delete({
      where: { id: userId },
    });
    return usuarioDeletado;
  }
}

export default new UserService();
