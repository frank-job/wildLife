import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Define the application environment
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'development';

// Define the port number the server will listen on
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({
    ok: true,
    message: 'Hello from Express API',
    serverTime: new Date().toISOString()
  });
});

// Simple animals API for demo
app.get('/api/animals', (req, res) => {
  const animals = [
    { id: 1, name: 'African Elephant', location: 'Savannah', info: 'Largest land mammal.' },
    { id: 2, name: 'Bald Eagle', location: 'Forests', info: 'Powerful bird of prey.' },
    { id: 3, name: 'Mountain Gorilla', location: 'Mountains', info: 'Endangered great ape.' },
    { id: 4, name: 'Lion', location: 'Savannah', info: 'Known as the king of the jungle.' }
  ];

  res.json({ ok: true, animals });
});

if (NODE_ENV === 'production') {
  const staticPath = path.join(__dirname, 'WildLife', 'dist');
  app.use(express.static(staticPath));

  app.get('*', (req, res) => {
    res.sendFile(path.join(staticPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
  console.log(`Environment: ${NODE_ENV}`);
});