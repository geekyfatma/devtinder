
const validator = require('validator');

const validatSingupData = (req) => {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !lastName) {
        throw new Error('First name and last name are required');
    }
    else if (firstName.length < 4 || lastName.length > 50) {
        throw new Error('First name and last name must be between 4 and 50 characters');
    }
    else if (!validator.isEmail(emailId)) {
        throw new Error('Invalid email address');
    }
    else if (!validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    })) {
        throw new Error('Password must contain at least 8 characters, one lowercase, one uppercase, one number and one symbol');
    }
};

const validateEditProfileData = (req) => {
    const allowedEditFields = [
      "firstName",
      "lastName",
      "emailId",
      "photoUrl",
      "gender",
      "age",
      "about",
      "skills",
    ];
  
    const isEditAllowed = Object.keys(req.body).every((field) =>
      allowedEditFields.includes(field)
    );
  
    return isEditAllowed;
  };
module.exports = { validatSingupData , validateEditProfileData};
