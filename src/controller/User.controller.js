import UserService from "../service/User.service.js";

class UserController {
  async getUserById(req, res) {
    try {
      // Lógica para obter um usuário pelo ID
      const userId = req.params.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }
      const usuario = await UserService.getUserById(userId);
      res.status(200).json(usuario);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async createUser(req, res) {
    try {
      const { username, password, userType } = req.body;
      if (!username || !password || !userType) {
        return res
          .status(400)
          .json({ error: "Username, password, and userType are required" });
      }
      const newUser = await UserService.createUser({
        username,
        password,
        userType,
      });
      res.status(201).json(newUser);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async updateUser(req, res) {
    try {
      const { id, username, password } = req.body;
      if (!id || !username || !password) {
        return res
          .status(400)
          .json({ error: "User ID, username, and password are required" });
      }
      const updatedUser = await UserService.updateUser(id, {
        username,
        password,
      });
      res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async deleteUser(req, res) {
    try {
      const userId = req.params.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }
      const deletedUser = await UserService.deleteUser(userId);
      res.status(200).json(deletedUser);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async listUsers(req, res) {
    try {
      const users = await UserService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }
}

export default new UserController();
