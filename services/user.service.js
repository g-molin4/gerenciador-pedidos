import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class UserService{
    //registra User para validação do token
    async register(req){
        try{
            const {login,password} = req.body;
            const checkUser = await User.find({login})    
            const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
            // console.log(checkUser);
            //se o campo de login ou senha não esteja preenchido retorna erro
            if(!login || !password){
                return {
                    status:400,
                    data:{
                        error: "Missing login or password fields"
                    }
                };
            }
            //caso tenha algum usuário com o mesmo nome de login retorna erro
            if(checkUser.length>0){
                return {
                    status:400,
                    data:{
                        error: "Login alredy in use"
                    }
                }
            }
            //valida a senha para seguir o padrão de senha forte, deve conter pelo menos um de cada: caracter maiúsculo, caracter minúsculo,caracter especial e numero. Também deve conter 8 dígitos.
            if(!regex.test(password)){
                return{
                    status:400,
                    data: {
                        error:"Your password must be strong. Please use at least 8 characters, including uppercase and lowercase letters, numbers, and special symbols."
                    }
                }
            }
            // utiliza a lib bcrypt para criptografar a senha
            const hashedPassword = await bcrypt.hash(password, 10);
            const user=await User.create({
                login,
                password: hashedPassword
            })
            return {
                status:201,
                data: {
                    message: "User " + login + " registered"
                }
            };
        }
        catch(error){
            return {
                status:400,
                data: {error: "Request error"}
            };
        }
    }
    // validação de login do User e retorna o token
    async login(req){
        try{
            const {login,password} = req.body;
            const user= await User.findOne({login});
            // caso não encontre o usuário retorna erro
            if(!user){
                return {
                    status:401,
                    data: {
                        error: "Invalid credentials"
                    }
                };
            }
            const validatePassword = await bcrypt.compare(password,user.password)
            //valida o campo de senha
            if(!validatePassword){
                return {
                    status:401,
                    data: {
                        error: "Invalid credentials"
                    }
                };
            }
            const token = jwt.sign(
                {email:user.email},
                process.env.JWT_SECRET,
                {expiresIn: "2m"}
            );
            //retorna o token gerado pelo JWT
            return {
                status: 200,
                data: {token}
            }
        }
        catch(error){
            console.log(error)
            return {
                status:400,
                data: {error: "Request error"}
            };
        }
    }
}

export default new UserService();