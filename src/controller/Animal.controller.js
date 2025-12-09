import { Router } from "express";
import AnimalController from "../controller/Animal.controller.js";

const router = Router();
const animalController = new AnimalController();

/**
 * @openapi
 * /animais:
 *   get:
 *     tags:
 *       - Animais
 *     summary: Lista todos os animais
 *     responses:
 *       200:
 *         description: Retorna todos os animais
 */
router.get("/animais", (req, res) => animalController.getAllAnimals(req, res));

/**
 * @openapi
 * /animais/{id}:
 *   get:
 *     tags:
 *       - Animais
 *     summary: Busca um animal pelo ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Animal encontrado
 *       404:
 *         description: Animal não encontrado
 */
router.get("/animais/:id", (req, res) => animalController.getAnimalById(req, res));

/**
 * @openapi
 * /animais:
 *   post:
 *     tags:
 *       - Animais
 *     summary: Cria um novo animal
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nomeGeral:
 *                 type: string
 *               nomeCientifico:
 *                 type: string
 *               genero:
 *                 type: string
 *               familia:
 *                 type: string
 *               popEstimada:
 *                 type: integer
 *               isDeleted:
 *                 type: boolean
 *               classificacao:
 *                 type: string
 *     responses:
 *       201:
 *         description: Animal criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/animais", (req, res) => animalController.createAnimal(req, res));

/**
 * @openapi
 * /animais:
 *   put:
 *     tags:
 *       - Animais
 *     summary: Atualiza um animal existente
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *               nomeGeral:
 *                 type: string
 *               nomeCientifico:
 *                 type: string
 *               genero:
 *                 type: string
 *               familia:
 *                 type: string
 *               popEstimada:
 *                 type: integer
 *               isDeleted:
 *                 type: boolean
 *               classificacao:
 *                 type: string
 *     responses:
 *       200:
 *         description: Animal atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.put("/animais", (req, res) => animalController.updateAnimal(req, res));

/**
 * @openapi
 * /animais/{id}:
 *   delete:
 *     tags:
 *       - Animais
 *     summary: Deleta um animal (soft delete)
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Animal deletado com sucesso
 */
router.delete("/animais/:id", (req, res) => animalController.deleteAnimal(req, res));

export default router;
