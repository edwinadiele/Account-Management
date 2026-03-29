const inventoryModel = require('../models/inventory-model');
const utilities = require('../utils/index');

exports.showClassification = async (req, res) => {
  const vehicles = await inventoryModel.getAllVehicles();
  res.render('inventory/classification-view', { vehicles });
};

exports.showVehicleDetail = async (req, res) => {
  try {
    const vehicle = await inventoryModel.getVehicleById(req.params.id);
    if (!vehicle) return res.status(404).render('errors/500', { message: 'Vehicle not found' });

    const vehicleHTML = utilities.buildVehicleHTML(vehicle);
    res.render('inventory/detail-view', { vehicleHTML, vehicle });
  } catch (err) {
    console.error(err);
    res.status(500).render('errors/500', { message: 'Server Error' });
  }
};

exports.addClassification = async (req, res) => {
  await inventoryModel.addClassification(req.body.classification_name);
  res.redirect('/inventory/manage');
};

exports.addVehicle = async (req, res) => {
  await inventoryModel.addVehicle(req.body);
  res.redirect('/inventory/manage');
};