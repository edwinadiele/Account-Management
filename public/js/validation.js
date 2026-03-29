function validateAccountForm() {
  const f = document.forms['accountForm'];
  if (!f.client_firstname.value || !f.client_lastname.value || !f.client_email.value) {
    alert('All fields are required');
    return false;
  }
  return true;
}

function validateVehicleForm() {
  const f = document.forms['vehicleForm'];
  if (!f.make.value || !f.model.value || !f.year.value || !f.price.value) {
    alert('Please fill in all required fields');
    return false;
  }
  return true;
}

function validatePasswordForm() {
  const password = document.forms['passwordForm'].client_password.value;
  if (!password || password.length < 8) {
    alert('Password must be at least 8 characters');
    return false;
  }
  return true;
}