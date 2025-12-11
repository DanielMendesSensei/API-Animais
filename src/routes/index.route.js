import { Router } from "express";
import UserRouter from "./user.route.js";
import ClassificacaoRouter from "./classificacao.route.js";
import AnimalRouter from "./animal.route.js";
import AuthRoute from "./auth.route.js";

const router = Router();

router.use("/users", UserRouter);
router.use("/classificacoes", ClassificacaoRouter);
router.use("/animals", AnimalRouter);
router.use("/auth", AuthRoute);

export default router;
