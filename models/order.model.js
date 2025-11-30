import mongoose from "mongoose";

const { Schema } = mongoose

// codigo de criação do Schema 
const OrderSchema = new Schema({
    "orderId": {
        "type": String,
        "required": [true, "Please send orderId"],
        "unique": true
    },
    "value": {
        "type": Schema.Types.Double,
        "required": [true, "Please send the order value"]
    },
    "creationDate": {
        "type": Date,
        "required": [true, "Please send the order creation date"]
    },
    "items": [{
        "productId": {
            "type": String,
            "required": [true,"Please send product ID"],
            "unique": true
        },
        "quantity": {
            "type": Number,
            "required": [true,"Please send quantity"]
        },
        "price":  {
            "type": Schema.Types.Double,
            "required": [true,"Please send product ID"]
        },
    }]
});

const Order = mongoose.model("Order",OrderSchema);

export default Order;