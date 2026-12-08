const express = require('express');
const bcrypt = require('bcrypt');
const cors = require('cors');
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

app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en el http://localhost:${PORT}`);
});