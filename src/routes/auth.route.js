import { Router } from "express";
import AuthController from "../controller/Auth.controller.js";

const AuthRoute = Router();

AuthRoute.post("/login", AuthController.login);
AuthRoute.post("/register", AuthController.register);

export default AuthRoute;
