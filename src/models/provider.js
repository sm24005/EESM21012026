const mongoose = require('mongoose');
//Valida el nrc en un esquema de mondoDb usando mongoose en node.js
const providerSchema = new mongoose.Schema({
    nrc: { type: String, required: true, unique: true},
    nit: { type: String, required: true },
    nombre: { type: String, required: true },
    direccion: { type: String, required: false }
});

module.exports = mongoose.model('Provider', providerSchema);
