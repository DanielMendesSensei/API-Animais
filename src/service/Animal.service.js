import { prisma } from "../config/prisma.js";

class AnimalService {
  async getAllAnimals() {
    // Lógica para obter todos os animais
    const animais = await prisma.animal.findMany();
    return animais;
  }

  async getAnimalById(id) {
    // Lógica para obter um animal pelo ID
    const animal = await prisma.animal.findUnique({
      where: { id: id },
    });
    return animal;
  }

  async createAnimal(animalData) {
    // Lógica para criar um novo animal
    const novoAnimal = await prisma.animal.create({
      data: animalData,
    });
    return novoAnimal;
  }

  async updateAnimal(id, animalData) {
    // Lógica para atualizar um animal existente
    const animalAtualizado = await prisma.animal.update({
      where: { id: id },
      data: animalData,
    });
    return animalAtualizado;
  }

  async softDeleteAnimal(id) {
    // Lógica para deletar um animal
    const animalDeletado = await prisma.animal.update({
      where: { id: id },
      data: { isDeleted: true },
    });
    return animalDeletado;
  }
}

export default new AnimalService();
