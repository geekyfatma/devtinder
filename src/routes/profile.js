const express = require("express");

require("dotenv").config();
const profileRouter = express.Router();
const { userAuth } = require("../middleware/auth");
const { validate } = require("../model/user");
const { validateEditProfileData } = require("../utils/validator");
const bcrypt = require("bcrypt");
const validator = require("validator");
profileRouter.get("/profile/view", userAuth, async (req, res) => {
    try {
        
         const user = req.user;
        res.status(200).send(user);

        // return res.status(200).send(decodedMessage);

    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
});


profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
    try {
      if (!validateEditProfileData(req)) {
        throw new Error("Invalid Edit Request");
      }
  
      const loggedInUser = req.user;
  
      Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
  
      await loggedInUser.save();
  
      res.json({
        message: `${loggedInUser.firstName}, your profile updated successfuly`,
        data: loggedInUser,
      });
    } catch (err) {
      res.status(400).send("ERROR : " + err.message);
    }
  });
  

  profileRouter.patch("/profile/password", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).send("Old and new password are required");
        }

        // Verify old password
        const isPasswordValid = await bcrypt.compare(
            oldPassword,
            loggedInUser.password
        );

        if (!isPasswordValid) {
            return res.status(400).send("Old password is incorrect");
        }

        // Validate new password
        if (!validator.isStrongPassword(newPassword)) {
            return res.status(400).send("Please enter a strong password");
        }

        // Hash new password
        const passwordHash = await bcrypt.hash(newPassword, 10);

        loggedInUser.password = passwordHash;

        await loggedInUser.save();

        res.status(200).json({
            message: "Password updated successfully"
        });

    } catch (err) {
        res.status(400).send("ERROR: " + err.message);
    }
});


module.exports = profileRouter;