const express = require('express');
const ordersRouter = require('./routes/orders');

const app = express();

app.use(express.json());

app.use('/api/orders', ordersRouter);

// endpoint للتحقق إن السيرفر شغال
app.get('/health', (req, res) => {
    res.json({ status: 'running' });
});

// Error Handler مركزي
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(err.statusCode || 500).json({ error: err.message });
});

module.exports = app;