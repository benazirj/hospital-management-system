const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const appointmentRoutes = require('./routes/appointmentRoutes');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/api/appointments', appointmentRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});