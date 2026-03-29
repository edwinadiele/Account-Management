const accountModel = require('../models/account-model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.showAccountManagement = (req, res) => {
  res.render('account/account-management', { client: req.session.client, message: req.session.message });
  req.session.message = null;
};

exports.updateAccount = async (req, res) => {
  const { client_firstname, client_lastname, client_email } = req.body;
  if (!client_firstname || !client_lastname || !client_email) {
    req.session.message = 'All fields are required';
    return res.redirect('/account/management');
  }
  await accountModel.updateAccount(req.session.client.client_id, { client_firstname, client_lastname, client_email });
  Object.assign(req.session.client, { client_firstname, client_lastname, client_email });
  req.session.message = 'Account updated successfully';
  res.redirect('/account/management');
};

exports.updatePassword = async (req, res) => {
  const { client_password } = req.body;
  if (!client_password || client_password.length < 8) {
    req.session.message = 'Password must be at least 8 characters';
    return res.redirect('/account/management');
  }
  const hashedPassword = bcrypt.hashSync(client_password, 10);
  await accountModel.updatePassword(req.session.client.client_id, hashedPassword);
  const token = jwt.sign({ client_id: req.session.client.client_id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.cookie('jwt', token, { httpOnly: true });
  req.session.message = 'Password updated successfully';
  res.redirect('/account/management');
};