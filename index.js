const cors= require('cors')
const express = require('express');
const DB =require('./DB/db')
const uploadRoutes = require('./Routes/Adroute') // adjust path as needed
const UserDataRoutes=require("./Routes/UserDataRoute")
const CartRoutes=require("./Routes/CartRoutes")
const AddressRoute=require('./Routes/AddressRoute')
const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 5000;



DB()

// Middleware to parse JSON requests (if you have API endpoints that need it)
app.use(express.json());
app.use(cors())

// Use your upload routes
app.use('/api', uploadRoutes);

//user Data routes
app.use('/api',UserDataRoutes)

//Cart Data Routes
app.use('api',CartRoutes)

//Address Data of user
app.use('/api',AddressRoute)

// Start server and run checks
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
});
