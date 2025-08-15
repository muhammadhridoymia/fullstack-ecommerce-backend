// routes/addressRoutes.js
const express = require('express');
const router = express.Router();
const { addAddress, getAddresses } = require('../Controllers/AddressController');

router.post('/upload/:identifier/addresses', addAddress);

module.exports = router;