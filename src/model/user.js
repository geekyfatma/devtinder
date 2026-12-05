
const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
      
    firstName: {
        type: String,
        required: true,
        minLength: 4,
        maxLength: 20,
        trim: true
    },

    lastName: {
        type: String,
        trim: true
    },

    emailId: {
        type: String,
        required: true,
        unique: true,
        index:true,
        lowercase: true,
        trim: true,
        validate: {
            validator: function (value) {
                return validator.isEmail(value);
            },
            message: props => `${props.value} is not a valid email address!`
        }
    },

    password: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        min: 18
    },

    gender: {
        type: String,
        lowercase: true,
        enum: {
            values: ["male", "female", "other"],
            enum: {
                values: ["male", "female", "other"],
                message: "{VALUE} is not a valid gender"
            },
        },
        // validator(value){
        //     if(!["male", "female", "other"].includes(value)){
        //         throw new Error(`${value} is not a valid gender`);
        //     }
        // }
    },

    photoUrl: {
        type: String,
        validate: {
            validator: function (value) {
                return !value || validator.isURL(value);
            },
            message: props => `${props.value} is not a valid URL!`
        }
    },

    about: {
        type: String,
        default: "This is default about the user"
    },

    skills: {
        type: [String],
        validate: {
            validator: function (value) {
                return value.length <= 10;
            },
            message: "Skills cannot exceed 10 items"
        }
    }

}, {
    timestamps: true
});


// Generate JWT Token
userSchema.methods.getJWT = function () {

    return jwt.sign(
        { userId: this._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

};


// Verify Password
userSchema.methods.verifyPassword = async function (passwordInputByUser) {

    return await bcrypt.compare(
        passwordInputByUser,
        this.password
    );

};


const User = mongoose.model("User", userSchema);

module.exports = User;
