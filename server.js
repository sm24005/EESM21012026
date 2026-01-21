const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const database = require('./src/config/database');

const providerRoutes = require('./src/routes/providerRoutes');
const authRoutes = require('./src/routes/authRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/proveedores', providerRoutes);

app.listen(PORT, () => {
    console.log(`Servidor de Prueba Real corriendo en el puerto ${PORT}`);
});