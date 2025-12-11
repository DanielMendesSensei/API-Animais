import AnimalService from "../service/Animal.service.js";
class AnimalController {
  async getAnimalById(req, res) {
    try {
      const { id } = req.params;
      const animal = await AnimalService.getAnimalById(id);
      res.status(200).json(animal);
    } catch (error) {
      res.status(500).json({ error: "Erro ao obter o animal" });
    }
  }

  async createAnimal(req, res) {
    try {
      const {
        nomeGeral,
        nomeCientifico,
        genero,
        familia,
        popEstimada,
        isDeleted,
        classificacao,
      } = req.body;

      if (
        !nomeGeral ||
        !nomeCientifico ||
        !genero ||
        !familia ||
        !popEstimada ||
        isDeleted === undefined ||
        !classificacao
      ) {
        return res
          .status(400)
          .json({ error: "Todos os campos são obrigatórios" });
      }

      const animalData = {
        nomeGeral,
        nomeCientifico,
        genero,
        familia,
        popEstimada,
        isDeleted,
        classificacao,
      };

      const novoAnimal = await AnimalService.createAnimal(animalData);
      res.status(201).json(novoAnimal);
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar o animal" });
    }
  }

  async updateAnimal(req, res) {
    try {
      const {
        id,
        nomeGeral,
        nomeCientifico,
        genero,
        familia,
        popEstimada,
        isDeleted,
        classificacao,
      } = req.body;
      if (
        !id ||
        !nomeGeral ||
        !nomeCientifico ||
        !genero ||
        !familia ||
        !popEstimada ||
        isDeleted === undefined ||
        !classificacao
      ) {
        return res
          .status(400) // Bad Request
          .json({ error: "Todos os campos são obrigatórios" });
      }
      const animalData = {
        nomeGeral,
        nomeCientifico,
        genero,
        familia,
        popEstimada,
        isDeleted,
        classificacao,
      };
      const animalAtualizado = await animalService.updateAnimal(id, animalData);
      res.status(200).json(animalAtualizado);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar o animal" });
    }
  }

  async deleteAnimal(req, res) {
    try {
      const { id } = req.params;
      const animalDeletado = await AnimalService.softDeleteAnimal(id);
      res.status(204).json(animalDeletado);
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar o animal" });
    }
  }

  async getAllAnimals(req, res) {
    try {
      const animais = await AnimalService.getAllAnimals();
      res.status(200).json(animais);
    } catch (error) {
      res.status(500).json({ error: "Erro ao obter os animais" });
    }
  }
}

export default new AnimalController();
