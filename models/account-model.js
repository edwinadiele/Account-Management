const pool = require('../db/connection');

exports.updateAccount = async (client_id, data) => {
  const sql = `UPDATE clients
               SET client_firstname = $1,
                   client_lastname = $2,
                   client_email = $3
               WHERE client_id = $4`;
  await pool.query(sql, [data.client_firstname, data.client_lastname, data.client_email, client_id]);
};

exports.updatePassword = async (client_id, hashedPassword) => {
  const sql = 'UPDATE clients SET client_password = $1 WHERE client_id = $2';
  await pool.query(sql, [hashedPassword, client_id]);
};