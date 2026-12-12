require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const Note = mongoose.model('Note', new mongoose.Schema({ title: String, body: String }, { timestamps: true }));

app.get('/api/notes', async (req, res) => {
  res.json(await Note.find().sort({ createdAt: -1 }));
});

app.post('/api/notes', async (req, res) => {
  res.status(201).json(await Note.create({ title: req.body.title, body: req.body.body }));
});

async function start() {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  console.log('MongoDB connected');
  const port = process.env.PORT || 5050;
  app.listen(port, () => console.log(`Notes API running on port ${port}`));
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});