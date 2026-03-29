exports.checkLoggedIn = (req, res, next) => {
  if (!req.session.client) {
    return res.redirect('/account/login');
  }
  next();
};