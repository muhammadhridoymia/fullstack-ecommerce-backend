const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  country: String,
  city: String,
  area: String,
  phone:String,
  home: String,
  addressDetails: String
});

const userSchema = new mongoose.Schema({
  name: String,
  identifier: String,
  addresses: [addressSchema],  // Array of address documents
  profileImage: String,
});

const User = mongoose.model('User', userSchema);
module.exports = User;