import express from "express";
import userController from "../controllers/user.controller.js";

const routerAuth= express.Router();
// organiza as rotas e chama os respectivos controllers
routerAuth.post("/register",userController.register);
routerAuth.post("/login",userController.login);

export default routerAuth;
