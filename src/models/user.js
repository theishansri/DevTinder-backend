const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error('Not a valid email');
            }
        }
    },
    password:{
        type:String,
        required:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error('Not a strong password')
            }
        }
    },
    age:{
        type:Number
    },
    gender:{
        type:String,
        validate(value){
            if(!['male','female','others'].includes(value)){
                throw new Error('not a valid gender');
            }
        }
    },
    photoUrl:{
        type:String,
        validate(value){
            if(!validator.isURL(value)){
                throw new Error('not a valid url');
            }
        }
    },
    about:{
        type:String,
        default:"This is a default description of the user"
    },
    skills:{
        type:[String],
        validate(value){
            if(value.length>3){
                throw new Error('max length can be 3')
            }
        }
    }
},{timestamps:true});


userSchema.methods.getJWT=async function(){
    const token=await jwt.sign({_id:this._id},process.env.SECRET_KEY,{
        expiresIn:'7d'
    });
    return token;
}
userSchema.methods.comparePassword=async function(password){
    return await bcrypt.compare(password,this.password);
};
userSchema.index({firstName:1,lastName:1})
const userModel = mongoose.model("User",userSchema);

module.exports={
    userModel
}