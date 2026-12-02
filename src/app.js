
require('dotenv').config();
const express = require("express");
const connectDB = require("./config/database");
const User = require("./model/user");
const { validatSingupData } = require("./utils/validator");
const bcrypt = require("bcrypt");
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json())
app.use(cookieParser())

app.post("/signup", async (req, res) => {
    try {
        // Step 1: Validate signup data
        validatSingupData(req);

        // Step 2: Get data
        const { firstName, lastName, emailId, password } = req.body;

        // Step 3: Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Step 4: Create user
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: passwordHash
        });

        // Step 5: Save user
        await user.save();

        res.status(201).send("User created successfully");

    } catch (err) {
        console.log(err);
        res.status(400).send({
            message: "User creation failed",
            error: err.message
        });
    }
});

app.post("/login", async (req, res) => {
    try {
        const { emailId, password } = req.body;

        if (!emailId || !password) {
            return res.status(400).send("Email and password are required");
        }

        const user = await User.findOne({ emailId });

        if (!user) {
            return res.status(401).send("Invalid email or password");
        }

        const isValidPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!isValidPassword) {
            return res.status(401).send("Invalid email or password");
        }
          // create a JWT TOKEN 
          // AND THE TOKEN TO COOKIEAND SEND  THE RESPONESE BACK TO THE USER
          const token = await jwt.sign({ userId: user._id },  "DEV@Tinder$790");
           console.log(token)
        res.cookie("token", token)
        res.status(200).send("Login successful");

    } catch (err) {
        res.status(500).send("Something went wrong: " + err.message);
    }
});

app.get("/profile", async (req, res) => {
    try {
        const cookies = req.cookies;
        const { token } = cookies;


        if (!token) {
            return res.status(401).send("Token not found");
        }

        const decodedMessage = jwt.verify(
            token,
            "DEV@Tinder$790"
        );

        const { userId } = decodedMessage;
        if(!userId){
            throw new Error("Invalid token: userId not found in token payload");
        }
    
        const user = await User.findById(userId);
        res.status(200).send(user);

        // return res.status(200).send(decodedMessage);

    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
});
//get user by email
// Get user by email
app.get("/user", async (req, res) => {
    const userEmail = req.query.emailId;

    try {
        const user = await User.find({ emailId: userEmail });

        if (user.length === 0) {
            return res.status(404).send("User not found");
        }

        res.send(user);

    } catch (err) {
        res.status(400).send("Something went wrong: " + err.message);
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
app.patch("/user/:userId", async (req, res) => {

    const userId = req.params?.userId;
    const data = req.body;
   

    try {
        const ALLOWED_UPDATE = [
           "photoUrl","about", "gender" , "age", "skills"
          ]
          const isUpdatedAllowed = Object.keys(data).every((k) =>
              ALLOWED_UPDATE.includes(k)
          )
          if(!isUpdatedAllowed){
             throw new Error("Invalid updates! Only photoUrl, about, gender, age and skills can be updated.")
          }
          if (data.skills && data.skills.length > 10) {
            throw new Error("Skills cannot exceed 10 items");
        }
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


