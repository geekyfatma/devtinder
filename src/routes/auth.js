const express = require('express');
const authRouter = express.Router();
const { validateSignUpData } = require("../utils/validator");
const bcrypt = require("bcrypt");
const User = require("../model/user");
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
authRouter.post("/signup", async (req, res) => {
    try {
      // Validation of data
      validateSignUpData(req);
  
      const { firstName, lastName, emailId, password } = req.body;
  
      // Encrypt the password
      const passwordHash = await bcrypt.hash(password, 10);
      console.log(passwordHash);
  
      //   Creating a new instance of the User model
      const user = new User({
        firstName,
        lastName,
        emailId,
        password: passwordHash,
      });
  
      const savedUser = await user.save();
      const token = await savedUser.getJWT();
  
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
  
      res.json({ message: "User Added successfully!", data: savedUser });
    } catch (err) {
      res.status(400).send("ERROR : " + err.message);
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