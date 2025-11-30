import express from "express";
import mongoose from "mongoose";
import router from "./routes/order.route.js";
import routerAuth from "./routes/auth.route.js";
import dotenv from "dotenv";


const app = express();
const port = 3000


//pega as variaveis de ambiente no .env
dotenv.config({quiet:true});



mongoose.connect(process.env.MONGO_CONNECTION);
app.use(express.json())
// console.log(mongoose)


//rotas utilizadas
app.use("/",router)  // Rota do Objeto Order
app.use("/auth",routerAuth)  // rotas de Autenticação do objeto Users

app.listen(port, () => {
   console.log("Application working!!!")
});
