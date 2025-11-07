const express = require('express');
const app = express();
const cors = require('cors');

// Set Option for Cors
const corsOptions = {
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
};

app.use(cors(corsOptions));

// Load env FIRST
require('dotenv').config();

// API Data
app.get('/api', (req, res) => {
  res.json({ data: ['React 19 -', 'Tailwind 4 -', 'Express 5 '] });
});

// New Route Contact
app.get('/contact', (req, res) => {
  res.json({
    name: 'Kim Yong',
    email: 'info@example.com',
    phone: '+49 123 456789',
    note: 'This is a simple note from Express',
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on Port ${process.env.PORT}`);
});
