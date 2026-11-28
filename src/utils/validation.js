const validator = require('validator');

const validateSignUpData=(req)=>{
    const allowedEditFields = ['lastName',"email","firstName","age","gender","about","skills","photoUrl"];
    const isEditAllowed=Object.keys(req.body).every(field=>allowedEditFields.includes(field));
    return isEditAllowed;
}

const validatePassword=(req)=>{
    const {password}=req.body;
    return validator.isStrongPassword(password);
}
module.exports={validateSignUpData,validatePassword};