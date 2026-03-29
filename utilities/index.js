exports.buildVehicleHTML = (vehicle) => {
  return `
    <h1>${vehicle.inv_make} ${vehicle.inv_model}</h1>
    <img src="${vehicle.inv_image}" alt="${vehicle.inv_make} ${vehicle.inv_model}" style="width:100%;max-width:500px">
    <p>Year: ${vehicle.inv_year}</p>
    <p>Price: $${Number(vehicle.inv_price).toLocaleString()}</p>
    <p>Mileage: ${Number(vehicle.inv_miles).toLocaleString()}</p>
    <p>Description: ${vehicle.inv_description || 'No description provided'}</p>
  `;
};