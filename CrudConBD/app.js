const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT;

//Gestión de rutas
const categoryRoute = require('./routes/CategoryRoute');

app.use(express.json());

app.use('/api/', categoryRoute);

app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en el http://localhost:${PORT}`);
});