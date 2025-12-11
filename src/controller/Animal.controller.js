import animalService from "../service/Animal.service.js";

class AnimalController {
  async getAllAnimals(req, res) {
    try {
      const animais = await animalService.getAllAnimals();
      res.status(200).json(animais);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar animais" });
    }
  }

  async getAnimalById(req, res) {
    try {
      const { id } = req.params;
      const animal = await animalService.getAnimalById(id);
      
      if (!animal) {
        return res.status(404).json({ error: "Animal não encontrado" });
      }
      
      res.status(200).json(animal);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar animal" });
    }
  }

  async createAnimal(req, res) {
    try {
      const { nomeGeral, nomeCientifico, genero, familia, popEstimada, isDeleted, classificacao } = req.body;
      
      if (!nomeGeral || !nomeCientifico) {
        return res.status(400).json({ error: "Nome geral e nome científico são obrigatórios" });
      }
      
      const novoAnimal = await animalService.createAnimal(req.body);
      res.status(201).json(novoAnimal);
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar animal" });
    }
  }

  async updateAnimal(req, res) {
    try {
      const { id, nomeGeral, nomeCientifico, genero, familia, popEstimada, isDeleted, classificacao } = req.body;
      
      if (!id) {
        return res.status(400).json({ error: "ID é obrigatório" });
      }
      
      const animalAtualizado = await animalService.updateAnimal(id, req.body);
      res.status(200).json(animalAtualizado);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar animal" });
    }
  }

  async deleteAnimal(req, res) {
    try {
      const { id } = req.params;
      await animalService.deleteAnimal(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar animal" });
    }
  }
}

export default AnimalController;