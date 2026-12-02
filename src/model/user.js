
const mongoose = require('mongoose');
const validator = require('validator');
const userSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true,
        minLength:4,
        maaxLength:20
    },

    lastName: {
        type: String
    },

    emailId: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    
        validate: {
            validator: function(value) {
                return validator.isEmail(value);
            },
            message: props => `${props.value} is not a valid email address!`
        }
    },

    password: {
        type: String,
        required:true,
        validate: {
            validator: function(value) {
                return validator.isStrongPassword(value);
            },
            message: props => `${props.value} Enter a strong password`
        }
    },

    age: {
        type: Number,
        min:18,
    
    },

    gender: {
        type: String,
       Validate(value){
        if(!['male', 'female', 'other'].includes(value.toLowerCase())) {
            throw new Error('Gender must be either male, female, or other');
        }
       }
    },
    photoUrl:{
        type:String,
        validate: {
            validator: function(value) {
                return validator.isURL(value);
            },
            message: props => `${props.value} is not a valid Url address!`
        }

    },
    about:{
        type:String,
        default:"This is default about the user"
    },
    skills:{
        type: [String]
    }

}, {
   timestamps:true
});

const User = mongoose.model('User', userSchema);

module.exports = User;
