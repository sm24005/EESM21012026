const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
    nrc: { type: String, required: true, },
    nit: { type: String, required: true },
    nombre: { type: String, required: true },
    direccion: { type: String, required: false }
});

module.exports = mongoose.model('Provider', providerSchema);
