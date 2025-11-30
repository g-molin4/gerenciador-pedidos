import OrderService from "../services/order.service.js"

class OrderController {
    async getOrder(req, res) {
        const result = await OrderService.getOrder(req);
        return res.status(result.status).json(result.data);
    }
    async getOrders(req,res){
        const result = await OrderService.getOrders(req);
        return res.status(result.status).json(result.data);
    }
    async createOrder(req, res) {
        const result = await OrderService.createOrder(req);
        return res.status(result.status).json(result.data);
    }
    async deleteOrder(req,res){
        const result = await OrderService.deleteOrder(req);
        return res.status(result.status).json(result.data);

    }
    async updateOrder(req,res){
        const result = await OrderService.updateOrder(req);
        return res.status(result.status).json(result.data);
    }
}

export default new OrderController();
