import app from './app';

const PORT = process.env.PORT ? Number(process.env.PORT) : 9090;

app.listen(PORT, () => {
  console.log(`Purchase Cart Service running on http://0.0.0.0:${PORT}`);
});
