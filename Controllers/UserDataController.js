const User=require("../Models/UserDataModels")
exports.UserData = async (req, res) => {
  try {
      const { name, identifier } = req.body;

      // Validate required fields
      if (!name || !identifier) {
          return res.status(400).json({ error: 'Name and identifier are required' });
      }
      console.log(name,identifier)

      // Check if user already exists
      const existingUser = await User.findOne({ identifier });
      if (existingUser) {
          return res.status(409).json({ message: 'User already exists' });
      }

      // Create new user
      const user = new User({  name, identifier,addresses:[], profileImage: '' 
      });

      await user.save();
      
      // Return success response with user data (excluding sensitive info if needed)
      return res.status(201).json({user});
      
  } catch (error) {
      console.error('Error in UserData:', error);
      return res.status(500).json({ 
          error: 'Internal server error',
          details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
  }
};
  
exports.GetUserData = async (req, res) => {
    try {
      const { identifier } = req.params; // Properly destructure the parameter
      
      // Search by either phone or email (identifier)
      const user = await User.findOne({identifier});
  
      if (!user) {
        return res.status(404).json({ 
          error: 'User not found',
          message: 'No user with that phone/email exists' 
        });
      }
  
      // Don't send sensitive data like password hashes

        //   const userData = {
      //     name: user.name,
      //     identifier: user.identifier,
      //     addresses: user.addresses || []
       //   };

  
      res.json(user);
      console.log(user)
    } catch (error) {
      console.error('GetUserData error:', error);
      res.status(500).json({ 
        error: 'Server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  };