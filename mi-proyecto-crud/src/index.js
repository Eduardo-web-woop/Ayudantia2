const express = require ("express");
const animalesRoutes = require("./routes/animales.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api",animalesRoutes);

app.listen(PORT, () =>{
    console.log('Servidor Iniciado en http://localhost:${PORT}');  
});