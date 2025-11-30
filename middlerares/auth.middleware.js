import jwt from "jsonwebtoken"


//fumção de validação do token de autenticação JWT
function authMiddleware(req,res,next){
    const token = req.headers.authorization?.split(" ")[1];

    //Se o token estiver vazio no header ele vai retornar a mensagem abaixo dizendo que o token não foi preenchido
    //O token deve seguir o padrão { "Authorization": "Bearer {{seu-token}}"}
    if(!token){
        return res.status(401).json({
            error: "Invalid token"
        })
    }

    try{
        // se conseguir validar o token o middleware passa para a proxima função
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user= decoded;
        next();
    }
    catch(error){
        console.log(error)
        //Algum erro na requisição
        return res.status(401).json({
            error: "Request not valid"
        })
    }
}

export default authMiddleware;