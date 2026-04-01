import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', business: 'Kohinoor Sales Agency' });
});

app.get('/api/brands', (req, res) => {
  res.json([
    { name: 'Firefox', category: 'Performance & lifestyle bicycles' },
    { name: 'Schnell', category: 'Comfort and commuter bicycles' },
    { name: 'Keysto', category: 'Value-focused everyday bicycles' },
    { name: 'Hero Lectro', category: 'Electric bicycles' },
  ]);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
