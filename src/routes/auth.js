const express = require('express');
const authRouter = express.Router();
const { validatSingupData } = require("../utils/validator");
const bcrypt = require("bcrypt");
const User = require("../model/user");
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
authRouter.post("/signup", async (req, res) => {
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

authRouter.post("/login", async (req, res) => {
    try {
        const { emailId, password } = req.body;

        if (!emailId || !password) {
            return res.status(400).send("Email and password are required");
        }

        const user = await User.findOne({
            emailId: emailId.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isValidPassword = await user.verifyPassword(password);

if (!isValidPassword) {
    return res.status(401).send("Invalid email or password");
}
          // create a JWT TOKEN 
          // AND THE TOKEN TO COOKIEAND SEND  THE RESPONESE BACK TO THE USER

          const token = user.getJWT();
         
        
          res.cookie("token", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });
        return res.status(200).send(user);

    } catch (err) {
        console.error("Login Error:", err);
    
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});
authRouter.post("/logout",  async (req, res) => {
    res.cookie("token" , null, {
        expires: new Date(Date.now())
    });
    res.status(200).send("Logout successful");
});
module.exports = authRouter;