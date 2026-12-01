
require('dotenv').config();

const express = require("express");


const connectDB = require("./config/database");
const User = require("./model/user");
const app = express();
app.use(express.json())
app.post("/signup", async (req, res) => {
console.log(req.body, "singup api is called")
    // craeting a new instance of the user model
    const user = new User(req.body)
   try{
    await user.save()// this function remaiss panding unitill the suers is save 
    res.send("user created suceesfully")
   }catch(err){
    res.status(400).send("user creattion failed")
   }
});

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


