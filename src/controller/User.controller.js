class UserController {
  async getUser(req, res) {
    try {
      // Lógica para obter um usuário pelo ID
      const userId = req.params.id;
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }
      const usuario = await userService.getUserById(userId);
      res.status(200).json(usuario);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async createUser(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res
          .status(400)
          .json({ error: "Username and password are required" });
      }
      const newUser = await userService.createUser({ username, password });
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
      const updatedUser = await userService.updateUser(id, {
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
      const deletedUser = await userService.deleteUser(userId);
      res.status(200).json(deletedUser);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async listUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }
}

export default new UserController();
