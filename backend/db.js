const mysql = require('mysql');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'ben@0070', // use your password
  database: 'appointmentdb'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('MySQL connected.');
});

module.exports = connection;