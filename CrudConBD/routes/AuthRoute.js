const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const pool = require('../config/bd');

require('dotenv').config();

router.post('/login',async (req,res)=>{
    const user = req.body;

    if(!user.username || !user.password){
        return res.status(400).json({status:400,message:'Usuario y Contraseña son obligatorios...'});
    }

    const sql = "SELECT NombreUsuario, CorreoElectronico, Password, Estado FROM Usuarios WHERE NombreUsuario = ? AND Estado = 1";

    pool.query(sql,[user.username, user.password],async (err, results)=>{
        if(err){
            return res.status(500).json({status:500,message:'Ocurrio un error con la base de datos...'});
        }
        
        if(results.length === 0){
            return res.status(401).json({status:401,message:'Usuario no autorizado...'});
        }

        let cUser = results[0];
        let isMatch = await bcrypt.compare(user.password, cUser.Password);

        if(!isMatch){
            return res.status(401).json({status:401,message:'Credenciales invalidas...'});
        }
        
        const token = jwt.sign({username: cUser.NombreUsuario, email: cUser.CorreoElectronico},process.env.JWT_SECRET_KEY,{expiresIn: '1h'});

        return res.status(200).json({status:200,message:'Login exitoso...', data: token})
        
    });

});

module.exports = router;