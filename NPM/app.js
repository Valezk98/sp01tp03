import express from "express";

// Crear una instancia de Express

const app = express();

// configurar el puerto que escuchará el servidor

const PORT = 3000;

// Ruta basica

app.get("/", (req, res) => {
    res.send("Hola, mundo!");
});

// Iniciar el servidor

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});