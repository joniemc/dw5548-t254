const jwt = require('jsonwebtoken');
require('dotenv').config();

const authMiddleware = (req, res, next)=>{
    const authHeader = req.headers['authorization'];
    
    if(!authHeader){
        return res.status(401).json({status:401,message:"No autorizado, falta el token."});
    }

    if(!authHeader.startsWith('Bearer ')){
        return res.status(401).json({status:401,message:"No autorizado, token no valido."});
    }    

    const token = authHeader.split(' ')[1];

    jwt.verify(token,process.env.JWT_SECRET_KEY, (err, results)=>{
        if(err){
            return res.status(401).json({status:401,message:"No autorizado, token no valido."});
        }

        next();
    });     
}

module.exports = authMiddleware;