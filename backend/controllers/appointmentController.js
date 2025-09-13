const db = require('../db');

exports.getAppointments = (req, res) => {
  db.query('SELECT * FROM appointments', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.getAppointmentById = (req, res) => {
  db.query('SELECT * FROM appointments WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result[0]);
  });
};

exports.createAppointment = (req, res) => {
  const { patient_name, doctor_name, appointment_date } = req.body;
  db.query('INSERT INTO appointments (patient_name, doctor_name, appointment_date) VALUES (?, ?, ?)',
    [patient_name, doctor_name, appointment_date], (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    });
};

exports.updateAppointment = (req, res) => {
  const { patient_name, doctor_name, appointment_date } = req.body;
  db.query('UPDATE appointments SET patient_name = ?, doctor_name = ?, appointment_date = ? WHERE id = ?',
    [patient_name, doctor_name, appointment_date, req.params.id], (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    });
};

exports.deleteAppointment = (req, res) => {
  db.query('DELETE FROM appointments WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
};