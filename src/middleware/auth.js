
const jwt = require("jsonwebtoken");
const User = require("../model/user");

const userAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).send("Please login first");
        }

        const decodedObj = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { userId } = decodedObj;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(401).send("User not found");
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(401).send("Invalid Token");
    }
};

module.exports = { userAuth };
