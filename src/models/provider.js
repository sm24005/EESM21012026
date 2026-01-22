const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema({
    nrc: { 
        type: String, 
        required: [true, 'El NRC es obligatorio'], 
        unique: true,
       
        match: [/^\d+-\d$/, 'El formato del NRC no es válido (ej: 123456-7)'] 
    },
    nit: { 
        type: String, 
        required: [true, 'El NIT es obligatorio'],
        match: [/^\d{4}-\d{6}-\d{3}-\d$/, 'El formato del NIT no es válido (ej: 0000-000000-000-0)']
    },
    nombre: { 
        type: String, 
        required: [true, 'El nombre es obligatorio'] 
    },
    direccion: { 
        type: String, 
        required: false 
    }
});

module.exports = mongoose.model('Provider', providerSchema);