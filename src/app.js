const express  = require("express");
const app = express();
app.use("/test", (req, res) =>{
    res.send("hello from the server")
})
app.use("/", (req, res) =>{
    res.send("hello from fatima")
})
app.listen(3000, () =>{
    console.log("server is running on port 3000")
})