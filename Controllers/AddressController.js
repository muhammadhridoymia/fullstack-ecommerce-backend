// controllers/addressController.js
const User = require('../Models/UserDataModels');

exports.addAddress = async (req, res) => {
  try {
    const { identifier } = req.params;
    const { country, city, area, phone, home, addressDetails } = req.body; 
    

    // Validate required fields
    if (!country || !city || !area || !home || !phone) {
      return res.status(400).json({ 
        error: 'Required address fields missing',
        received: req.body
      });
    }

    const newAddress = { country, city, area, phone, home, addressDetails };

  
    const user = await User.findOne({ identifier });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    user.addresses.push(newAddress);
    await user.save();


    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('Updated user:',user);
    
    // Return user data
    res.status(201).json(user);

  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};