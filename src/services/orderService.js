const pool = require('../config/database');

async function purchaseProduct(productId, quantity = 1) {
    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        // Atomic UPDATE — القراءة والكتابة في نفس الوقت
        // AND stock >= quantity يمنع النتيجة تصير سالبة
        const [result] = await conn.execute(
            `UPDATE products
             SET stock = stock - ?
             WHERE id = ? AND stock >= ?`,
            [quantity, productId, quantity]
        );

        // إذا 0 rows تأثرت = المخزون ما كفى
        if (result.affectedRows === 0) {
            await conn.rollback();
            const err = new Error('Insufficient stock');
            err.statusCode = 409;
            throw err;
        }

        // إنشاء الطلب
        const [order] = await conn.execute(
            `INSERT INTO orders (product_id, quantity, status)
             VALUES (?, ?, 'confirmed')`,
            [productId, quantity]
        );

        // نجلب المخزون الحالي بعد التعديل
        const [rows] = await conn.execute(
            `SELECT stock FROM products WHERE id = ?`,
            [productId]
        );

        await conn.commit();

        return {
            orderId: order.insertId,
            remainingStock: rows[0].stock
        };

    } catch (error) {
        await conn.rollback();
        throw error;

    } finally {
        conn.release(); // إعادة الـ connection للـ pool
    }
}

module.exports = { purchaseProduct };