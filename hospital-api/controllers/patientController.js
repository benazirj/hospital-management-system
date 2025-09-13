const db = require('../db');
// Add patient
exports.addPatient = (req, res) => {
  const { name, age, gender, admittedDate } = req.body;
  const sql = 'INSERT INTO patients (name, age, gender, admittedDate) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, age, gender, admittedDate], (err, result) => {
    if (err) return res.status(500).json({ message: 'Insert failed', error: err });
    res.json({ message: 'Patient added successfully', id: result.insertId });
  });
};
// Get all patients
exports.getPatients = (req, res) => {
  db.query('SELECT * FROM patients', (err, results) => {
    if (err) return res.status(500).json({ message: 'Fetch failed', error: err });
    res.json({ patients: results });
  });
};
// Update patient
exports.updatePatient = (req, res) => {
  const { id } = req.params;
  const { name, age, gender, admittedDate } = req.body;
  const sql = 'UPDATE patients SET name=?, age=?, gender=?, admittedDate=? WHERE id=?';
  db.query(sql, [name, age, gender, admittedDate, id], (err) => {
    if (err) return res.status(500).json({ message: 'Update failed', error: err });
    res.json({ message: 'Patient updated successfully' });
  });
};
// Delete patient
exports.deletePatient = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM patients WHERE id=?';
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: 'Delete failed', error: err });
    res.json({ message: 'Patient deleted successfully' });
  });
};

