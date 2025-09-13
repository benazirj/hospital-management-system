const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
// Serve static files (frontend)
app.use(express.static('public'));
// Import route files
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');
const appointmentRoutes = require('./routes/appointmentRoutes');
 // ✅ Appointment routes
// Use the route handlers
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
// ✅ Appointment integration
// Start the server
app.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080');
});
