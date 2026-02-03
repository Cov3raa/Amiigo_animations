import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(join(__dirname, '..', 'public')));

// Serve client build in production
app.use(express.static(join(__dirname, '..', 'client', 'dist')));

// API endpoint to list available models
app.get('/api/models', (req, res) => {
  res.json({
    message: 'Available models',
    models: []  // You can add logic to scan the public/models folder
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Serving models from public/models`);
});
