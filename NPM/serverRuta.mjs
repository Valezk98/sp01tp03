import express from 'express';

const app = express();

const PORT = 3000;

//Ruta GET con parametro de ruta

//solicitud http://localhost:3000/user/123

app.get('/user/:id', (req, res) =>{
    const userId = req.params.id;
    res.send(`User id: ${userId}`)
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});