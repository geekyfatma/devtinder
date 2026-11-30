const express  = require("express");
const app = express();
// this is on;y jalde get user
app.get("/user", (req, res) =>{
    res.send({firstname: "fatima", lastname: "khan"})
})
app.post("/user", (req, res) =>{
    res.send("Data sucessfully saved to the databse")
})

app.delete("/user", (req, res) =>{
    res.send("Data suceesfully deleted from the databse")
})
app.use("/test", (req, res) =>{
    res.send("hello from the server")
})
// app.use("/", (req, res) =>{
//     res.send("hello from fatima")
// })
app.listen(3000, () =>{
    console.log("server is running on port 3000")
})