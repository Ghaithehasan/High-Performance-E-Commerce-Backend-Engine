const orderService = require('../services/orderService');

async function buyProduct(req, res, next) {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
        return res.status(400).json({ error: 'productId is required' });
    }

    try {
        const result = await orderService.purchaseProduct(productId, quantity);

        res.status(201).json({
            success: true,
            orderId: result.orderId,
            remainingStock: result.remainingStock
        });

    } catch (error) {
        next(error);
    }
}

module.exports = { buyProduct };