const express = require('express');
const router = express.Router();
const providerController = require('../controllers/providerController');
const auth = require('../middleware/auth');

router.get('/', auth, providerController.getAllProviders);
router.get('/:id', auth, providerController.getProviderById);
router.post('/', auth, providerController.createProvider);
router.put('/:id', auth, providerController.updateProvider);
router.delete('/:id', auth, providerController.deleteProvider);

module.exports = router;