import Order from "../models/order.model.js";
import Validator from "../utils/validator.util.js"

class OrderService {
    //pega um Order
    async getOrder(req) { 
        try {
            const { id } = req.params;
            const order = await Order.findOne({
                orderId: id
            }).exec();

            //se o elemento produrado não existir retorna um erro
            if (!order) {
                return {
                    status: 404,
                    data: { error: "Order " + id + " not found" }
                };
            }
            return {
                status: 200,
                data: order
            };
        }
        catch (error) {
            return {
                status: 400,
                data: {
                    error: "Request error"
                }
            }
        }
    }
    //retorna todos os Orders
    async getOrders(req) {
        try {
            const orders = await Order.find({}).exec();
            return {
                status: 200,
                data: orders
            }
        }
        catch (error) {
            return {
                status: 400,
                data: { error: "Request error" }
            }
        }
    }
    //criar um order
    async createOrder(req) {
        try {
            //mapeamento dos campos
            const mapItems = req.body.items.map(item => ({
                productId: item.idItem,
                quantity: parseInt(item.quantidadeItem),
                price: parseFloat(item.valorItem)
            }));
            const fields = {
                orderId: req.body.numeroPedido,
                value: parseFloat(req.body.valorTotal),
                creationDate: req.body.dataCriacao,
                items: mapItems 
            }

            //validação de preenchimento dos campos, caso falte algum ele retorna erro
            if(!fields.orderId || !fields.creationDate || !fields.value || !fields.items){
                return {
                    status: 400,
                    data:{
                        error: "Missing required fields"
                    }
                }
            }
            //validação de data do campo dataCriacao
            if(!Validator.dateValidator(fields.creationDate)){
                return {
                    status:400,
                    data: {
                        error: "Field dataCriacao must be valid date"
                    }
                }
            }
            const createdOrder = await Order.create(fields);
            return {
                status: 201,
                data: {
                    message: "Order created sucessfully",
                    orderId: createdOrder.orderId
                }
            }
        }
        catch (error) {
            console.log(error)
            return {
                status: 400,
                data: { error: "Error inserting order check if numeroPedido or idItem doesn't already exists" }
            }
        }
    }
    //deletar um order
    async deleteOrder(req) {
        try {
            const { id } = req.params;
            const order = await Order.deleteOne({
                orderId: id
            })
            // caso tenha deletado algo retorna que o order foi deletado, caso contrário vai retornar um erro
            if (order.deletedCount > 0) {
                return {
                    status:200,
                    data:{
                        message: "Order " + id + " Deleted",
                    }
                }
            }
            else {
                return {
                    status: 404,
                    data:{
                        error: "Order " + id + " not found",
                    }
                }
            }
        }
        catch (error) {
            return {
                status: 400,
                data: {
                    error: "Request error"
                }
            }
        }
    }
    async updateOrder(req){
        try {
            const { id } = req.params;
            //mapeamento dos campos
            const mapItems = req.body.items.map(item => ({
                productId: item.idItem,
                quantity: parseInt(item.quantidadeItem),
                price: parseFloat(item.valorItem)
            }));
            const fields = {
                value: parseFloat(req.body.valorTotal),
                creationDate: req.body.dataCriacao,
                items: mapItems
            }
            //validação dos campos, retorna erro caso algo esteja faltando
            if( !id || !fields.creationDate || !fields.value || !fields.items){
                return {
                    status: 400,
                    data:{
                        error: "Missing required fields"
                    }
                }
            }
            //validação de data do campo dataCriacao
            if(!Validator.dateValidator(fields.creationDate)){
                return {
                    status:400,
                    data: {
                        error: "Field dataCriacao must be valid date"
                    }
                }
            }
            const order = await Order.updateOne(
                {
                    orderId: id
                },
                fields
            );
            //caso tenha encontrado o order e modificado retorna que o order foi modificado, caso contrário, retorna que o order não foi encontrado
            if(order.modifiedCount>0){
                return {
                    status:200,
                    data:{
                        message: "Order " +id+" modified"
                    }
                }
            }
            else{
                return {
                    status:404,
                    data:{
                        error: "Order " +id+ " not found"
                    }
                }
            }
        }
        catch (error) {
            return {
                status:400,
                data:{
                    error: "Request error"
                }
            }
        }

    }
}

export default new OrderService();