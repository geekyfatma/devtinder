
require('dotenv').config();

const express = require("express");


const connectDB = require("./config/database");
const User = require("./model/user");
const app = express();
app.use(express.json())
app.post("/signup", async (req, res) => {
// console.log(req.body, "singup api is called")
    // craeting a new instance of the user model
    const user = new User(req.body)
   try{
    await user.save()// this function remaiss panding unitill the suers is save 
    res.send("user created suceesfully")
   }catch(err){
    res.status(400).send("user creattion failed")
   }
});
//get user by email
// Get user by email
app.get("/user", async (req, res) => {
    const userEmail = req.query.emailId;

    try {
        const user = await User.find({ emailId: userEmail });
        if(user.lenth === 0){
            res.status(404).send("user not found")
        }
        else{
            res.send(user);
        }
        
    } catch (err) {
        res.status(400).send("Something went wrong");
    }
});
//feed api gert/feed - get all the users from the databse
app.get("/feed", async(req, res) =>{
     try{
        const users = await User.find({});
        res.send(users)
     }catch(err){
        res.status(400).send("something went wrong")
     }
})
//delete a user from the database
app.delete("/user", async (req, res) => {
    const userId = req.body.userId;

    try {
        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.status(200).send("User deleted successfully");

    } catch (err) {
        res.status(400).send("Something went wrong: " + err.message);
    }
});
//update a user from the databse 
app.patch("/user", async (req, res) => {

    const userId = req.body.userId;
    const data = req.body;

    try {

        const user = await User.findByIdAndUpdate(
            userId,
            data,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.status(200).send({
            message: "User updated successfully",
            data: user
        });

    } catch (err) {
        res.status(400).send("Something went wrong: " + err.message);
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


