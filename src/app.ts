import express from 'express';
import healthRouter from './routes/health';
import cartRouter from './routes/cart';
import ordersRouter from './routes/orders';
import docsRouter from './routes/docs';

const app = express();
app.use(express.json());

app.use('/health', healthRouter);
app.use('/cart', cartRouter);
app.use('/orders', ordersRouter);
app.use('/docs', docsRouter);

// Root route returns basic service info
app.get('/', (_req, res) => {
	res.json({
		service: 'Purchase Cart Service',
		version: '0.1.0',
		endpoints: ['/health', '/cart', '/orders']
	});
});

export default app;
