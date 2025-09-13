const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de la API 
// app.use('/auth', require('./routes/auth'));
   app.use('/proveedores', require('./routes/proveedores'));
   app.use('/productos', require('./routes/productos'));
// app.use('/recepciones', require('./routes/recepciones'));

app.get('/', (req, res) => {
    res.send('API de Inventario de Medicamentos funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});