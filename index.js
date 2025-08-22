const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
// Lista fixa de profissionais (pode virar persistência depois)
const PROFESSIONALS = [
  { id: 'p1', name: 'João - Barbeiro' },
  { id: 'p2', name: 'Carlos - Especialista em fade' },
  { id: 'p3', name: 'Mariana - Corte feminino' }
];

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ bookings: [] }, null, 2));
}

function readData() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/bookings', (req, res) => {
  const data = readData();
  res.json(data.bookings);
});

app.get('/api/professionals', (req, res) => {
  res.json(PROFESSIONALS);
});

app.post('/api/bookings', (req, res) => {
  const { name, phone, date, time, service } = req.body;
  const { professional } = req.body;
  if (!name || !phone || !date || !time || !service || !professional) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const data = readData();
  const booking = {
    id: uuidv4(),
    name,
    phone,
    date,
    time,
    service,
  professional,
    createdAt: new Date().toISOString()
  };

  data.bookings.push(booking);
  writeData(data);

  res.status(201).json(booking);
});

app.delete('/api/bookings/:id', (req, res) => {
  const id = req.params.id;
  const data = readData();
  const idx = data.bookings.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = data.bookings.splice(idx, 1)[0];
  writeData(data);
  res.json(removed);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
