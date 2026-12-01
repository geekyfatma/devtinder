
require('dotenv').config();

const express = require("express");


const connectDB = require("./config/database");
const User = require("./model/user");
const app = express();

app.post("/signup", async (req, res) => {
   
    // craeting a new instance of the user model
    const user = new User({
        firstName : "Virat",
        lastName : "Kholi",
        email:"kholi@gmail.com",
        password:"kholi@123"
    })
   try{
    await user.save()// this function remaiss panding unitill the suers is save 
    res.send("user created suceesfully")
   }catch(err){
    res.status(400).send("user creattion failed")
   }
})

connectDB()
.then(() => {
    console.log("Database connected etablished");
    app.listen(3000, () => {
        console.log("server is susessfully listining on port 3000");
    });
})
.catch((err) => {
    console.log("Database connection failed", err);
});


