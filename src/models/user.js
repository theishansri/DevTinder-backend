const mongoose = require('mongoose');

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
        trim:true
    },
    password:{
        type:String,
        required:true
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
        type:String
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

const userModel = mongoose.model("User",userSchema);

module.exports={
    userModel
}