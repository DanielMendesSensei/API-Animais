import { Router } from "express";
import AnimalController from "../controller/Animal.controller.js";

const AnimalRouter = Router();

AnimalRouter.get("/", AnimalController.getAllAnimals);
AnimalRouter.get("/:id", AnimalController.getAnimalById);
AnimalRouter.post("/", AnimalController.createAnimal);
AnimalRouter.put("/", AnimalController.updateAnimal);
AnimalRouter.delete("/:id", AnimalController.deleteAnimal);

export default AnimalRouter;
