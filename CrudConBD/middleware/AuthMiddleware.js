const authMiddleware = (req, res, next)=>{
    const authHeader = req.headers['token'];
    
    if(!authHeader){
        return res.status(401).json({status:401,message:"No autorizado, falta el token."});
    }

    next();
    
}

module.exports = authMiddleware;