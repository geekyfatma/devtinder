const express = require("express");

require("dotenv").config();
const profileRouter = express.Router();
const { userAuth } = require("../middleware/auth");

profileRouter.get("/profile", userAuth, async (req, res) => {
    try {
        
         const user = req.user;
        res.status(200).send(user);

        // return res.status(200).send(decodedMessage);

    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
});

module.exports = profileRouter;