const db = require('../db');
// Add doctor
exports.addDoctor = (req, res) => {
  const { name, specification, phone, joiningDate } = req.body;
  const sql = 'INSERT INTO doctors (name, specification, phone, joiningDate) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, specification, phone, joiningDate], (err, result) => {
    if (err) return res.status(500).json({ message: 'Insert failed', error: err });
    res.json({ message: 'Doctor added successfully', id: result.insertId });
  });
};
// Get all doctors
exports.getDoctors = (req, res) => {
  db.query('SELECT * FROM doctors', (err, results) => {
    if (err) return res.status(500).json({ message: 'Fetch failed', error: err });
    res.json({ doctors: results });
  });
};
// Update doctor
exports.updateDoctor = (req, res) => {
  const { id } = req.params;
  const { name, specification, phone, joiningDate } = req.body;
  const sql = 'UPDATE doctors SET name=?, specification=?, phone=?, joiningDate=? WHERE id=?';
  db.query(sql, [name, specification, phone, joiningDate, id], (err) => {
    if (err) return res.status(500).json({ message: 'Update failed', error: err });
    res.json({ message: 'Doctor updated successfully' });
  });
};
// Delete doctor
exports.deleteDoctor = (req, res) => {
  const doctorId = req.params.id;
  const sql = 'DELETE FROM doctors WHERE id=?';
  db.query(sql, [doctorId], (err) => {
    if (err) return res.status(500).json({ message: 'Delete failed', error: err });
    res.json({ message: 'Doctor deleted successfully' });
  });
};
