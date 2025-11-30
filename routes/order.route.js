import express from "express";
import orderController from "../controllers/order.controller.js";
import authMiddleware from "../middlerares/auth.middleware.js";

const router= express.Router();

//organização das rotas, faz a validação do middleware de autenticação (authMiddleware) e chama os respectivos controllers
router.post("/order",authMiddleware,orderController.createOrder);
router.get("/order/list",authMiddleware,orderController.getOrders);
router.get("/order/:id",authMiddleware,orderController.getOrder);
router.put("/order/:id",authMiddleware,orderController.updateOrder);
router.delete("/order/:id",authMiddleware,orderController.deleteOrder);


export default router;