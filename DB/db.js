require('dotenv').config();



const mongoose=require('mongoose');
const url=process.env.MONGO_URI;


const db = async () => {
    try {
        await mongoose.connect(url);
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:', error);
    }
};

module.exports=db;