import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const app = express();
const PORT = process.env.PORT || 5000; // Ensure you use the environment variable for PORT

// Handle __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files (like favicon)
app.use(express.static(path.join(__dirname, 'public')));

// Set Content-Security-Policy header
app.use((req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self';"
  );
  next();
});

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.use(bodyParser.json());

// MongoDB Connection
dotenv.config();
mongoose.connect(process.env.MONGODB_URI) // Use the environment variable directly
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log('❌ MongoDB Error:', err));

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Schema and Model
const passwordSchema = new mongoose.Schema({
  websiteName: String,
  userName: String,
  password: String,
});
const Password = mongoose.model('Password', passwordSchema);

// Root route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Get all passwords
app.get('/api/passwords', async (req, res) => {
  try {
    const passwords = await Password.find();
    res.status(200).json(passwords);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new password
app.post('/api/passwords', async (req, res) => {
  try {
    const newPassword = new Password(req.body);
    await newPassword.save();
    res.status(201).json(newPassword);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a password
app.put('/api/passwords/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPassword = await Password.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updatedPassword);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a password
app.delete('/api/passwords/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Password.findByIdAndDelete(id);
    res.status(200).json({ message: 'Password deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
