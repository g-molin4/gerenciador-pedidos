import UserService from "../services/user.service.js";



class userController{
    async register(req,res){
        const result = await UserService.register(req);
        console.log(result)
        return res.status(result.status).json(result.data);
    }
    async login(req,res){
        const result = await UserService.login(req);
        return res.status(result.status).json(result.data);
    }
}

export default new userController();