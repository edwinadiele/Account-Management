const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const inventoryRoutes = require('./routes/inventory-routes');
const accountRoutes = require('./routes/account-routes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

app.use('/inventory', inventoryRoutes);
app.use('/account', accountRoutes);

// Error handling
app.use((req, res) => res.status(404).render('errors/500', { message: 'Page not found' }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('errors/500', { message: 'Server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));