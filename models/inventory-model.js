const pool = require('../db/connection');

exports.getAllVehicles = async () => {
  const sql = 'SELECT * FROM inventory';
  const result = await pool.query(sql);
  return result.rows;
};

exports.getVehicleById = async (inv_id) => {
  const sql = 'SELECT * FROM inventory WHERE inv_id = $1';
  const result = await pool.query(sql, [inv_id]);
  return result.rows[0];
};

exports.addClassification = async (classification_name) => {
  const sql = 'INSERT INTO car_classifications (classification_name) VALUES ($1)';
  await pool.query(sql, [classification_name]);
};

exports.addVehicle = async (vehicle) => {
  const sql = `INSERT INTO inventory (inv_make, inv_model, inv_year, inv_price, inv_miles, inv_image, inv_thumbnail, classification_id)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`;
  const values = [
    vehicle.make,
    vehicle.model,
    vehicle.year,
    vehicle.price,
    vehicle.miles,
    vehicle.image,
    vehicle.thumbnail,
    vehicle.classification_id
  ];
  await pool.query(sql, values);
};