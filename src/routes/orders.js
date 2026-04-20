const express = require('express');
const router = express.Router();
const { buyProduct } = require('../controllers/orderController');

router.post('/buy', buyProduct);

module.exports = router;