const db = require('../db');
// Get all appointments with patient and doctor details
exports.getAppointments = (req, res) => {
  const sql = `
    SELECT 
      a.id,
      a.appointment_date,
      a.patient_id,
      p.name AS patient_name,
      a.doctor_id,
      d.name AS doctor_name
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN doctors d ON a.doctor_id = d.id
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};
// Get appointment by ID
exports.getAppointmentById = (req, res) => {
  const sql = `
    SELECT 
      a.id,
      a.appointment_date,
      a.patient_id,
      p.name AS patient_name,
      a.doctor_id,
      d.name AS doctor_name
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN doctors d ON a.doctor_id = d.id
    WHERE a.id = ?
  `;
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result[0]);
  });
};
// Create a new appointment
exports.createAppointment = (req, res) => {
  const { patient_id, doctor_id, appointment_date } = req.body;

  const sql = `
    INSERT INTO appointments (patient_id, doctor_id, appointment_date)
    VALUES (?, ?, ?)
  `;
  db.query(sql, [patient_id, doctor_id, appointment_date], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
};
// Update an existing appointment
exports.updateAppointment = (req, res) => {
  const { patient_id, doctor_id, appointment_date } = req.body;
  const sql = `
    UPDATE appointments 
    SET patient_id = ?, doctor_id = ?, appointment_date = ?
    WHERE id = ?
  `;
  db.query(sql, [patient_id, doctor_id, appointment_date, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
};
// Delete an appointment
exports.deleteAppointment = (req, res) => {
  db.query('DELETE FROM appointments WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
};
