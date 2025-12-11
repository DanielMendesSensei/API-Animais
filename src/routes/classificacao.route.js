import { Router } from "express";
import ClassificacaoController from "../controller/Classificacao.controller.js";

const ClassificacaoRouter = Router();

ClassificacaoRouter.get("/", ClassificacaoController.getClassificacao);
ClassificacaoRouter.post("/", ClassificacaoController.createClassificacao);
ClassificacaoRouter.put("/", ClassificacaoController.updateClassificacao);
ClassificacaoRouter.delete("/:id", ClassificacaoController.deleteClassificacao);

export default ClassificacaoRouter;
