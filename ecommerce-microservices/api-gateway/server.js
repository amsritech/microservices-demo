const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use('/products', createProxyMiddleware({ target: 'http://product-service:3001', changeOrigin: true }));
app.use('/users', createProxyMiddleware({ target: 'http://user-service:3002', changeOrigin: true }));
app.use('/cart', createProxyMiddleware({ target: 'http://cart-service:3003', changeOrigin: true }));
app.use('/orders', createProxyMiddleware({ target: 'http://order-service:3004', changeOrigin: true }));

app.listen(3000, () => console.log('Gateway running'));
