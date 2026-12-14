const express = require('express');
const bcrypt = require('bcrypt');
const cors = require('cors');
const axios = require('axios');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT;

//Gestión de rutas
const categoryRoute = require('./routes/CategoryRoute');
const authRoute = require('./routes/AuthRoute');

app.use(express.json());
app.use(cors());

app.use('/api/', categoryRoute);
app.use('/api/', authRoute);

app.get('/gethash/:password',async (req,res)=>{
    const password = req.params.password;

    const saltRound = 10;

    const hash = await bcrypt.hash(password, saltRound);

    return res.send(hash);
});

app.get('/api/posts',async (req, res)=>{
    try{
        let url = process.env.ENDPOINT_API_TERCEROS+'/posts';
        console.log(url);

        const rersponseAxios = await axios.get(url);
        let posts = rersponseAxios.data;

        return res.status(200).json({status:200, message:'Success', data: posts});


    }catch(error){
        return res.status(500).json({status:500, message:'Ocurrui un error inesperado intentelo mas tarde..'});
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en el http://localhost:${PORT}`);
});