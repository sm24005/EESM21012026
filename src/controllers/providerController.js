const Provider = require('../models/provider');

exports.createProvider = async (req, res) => {
    try {
        const newProvider = new Provider(req.body);
        await newProvider.save();
        res.status(201).json(newProvider);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear proveedor' });
    }
};

exports.getAllProviders = async (req, res) => {
    try {
        const { nrc, nombre } = req.query;
        let busqueda = {};
    if (nrc) {
        busqueda.nrc = { $regex: nrc, $options: 'i' };
    }
    if (nombre) {
            busqueda.nombre = { $regex: nombre, $options: 'i' };
    }
    const providers = await Provider.find(busqueda);
    res.json(providers);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener proveedores' });
    }
};

exports.getProviderById = async (req, res) => {
    try {
        const provider = await Provider.findById(req.params.id);
        if (!provider) return res.status(404).json({ error: 'Proveedor no encontrado' });
        res.json(provider);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener proveedor' });
    }
};

exports.updateProvider = async (req, res) => {
    try {
        const updatedProvider = await Provider.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProvider);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar proveedor' });
    }
};

exports.deleteProvider = async (req, res) => {
    try {
        await Provider.findByIdAndDelete(req.params.id);
        res.json({ message: 'Proveedor eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar proveedor' });
    }
};