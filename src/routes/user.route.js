import { Router } from "express";
import UserController from "../controller/User.controller.js";

const UserRouter = Router();

UserRouter.get("/", UserController.listUsers);
UserRouter.post("/", UserController.createUser);
UserRouter.get("/:id", UserController.getUserById);
UserRouter.put("/:id", UserController.updateUser);
UserRouter.delete("/:id", UserController.deleteUser);

export default UserRouter;
