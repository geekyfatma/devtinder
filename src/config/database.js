const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
       
    } catch (err) {
        console.error("Database connection failed:", err.message);
        throw err;
    }
};

module.exports = connectDB;