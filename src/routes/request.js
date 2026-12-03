const express = require("express");

require("dotenv").config();
const requestRouter = express.Router();
const { userAuth } = require("../middleware/auth");


requestRouter.post("/sendConnectionRequest", userAuth, async (req, res) =>{ 
    const user = req.user

   console.log("send connection request api is hit", user)
      res.send(user.firstName+"  "+"send connection request api is hit")
   // try{
      
   // }
   // catch(err){
   //     res.status(400).send("something went wrong")
   // }
})
module.exports = requestRouter;