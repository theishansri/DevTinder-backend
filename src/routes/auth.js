const express = require('express');
const bcrypt = require('bcrypt');
const validator = require('validator');
const {userModel:User} = require('../models/user');


const authRouter = express.Router();

authRouter.post('/signup',async (req,res)=>{
    const {password} = req.body;

    const passwordHash = await bcrypt.hash(password,10);

    const user = new User({...req.body,password:passwordHash});
    user.save().then(()=>{
        res.send('user saved');
    }).catch((err)=>{
        console.log('user saving not successful');
        console.log(err);
        res.send(err);
    });

});

authRouter.post('/login',async(req,res)=>{
    try{
        const {emailId,password}=req.body;
        if(!validator.isEmail(emailId)){
            res.status(401).send('Enter valid emailId');
        }
        const user = await User.findOne({emailId});
        if(!user){
            res.status(401).send('Not a valid user');
        }else{
            const isCorrectPassword = await user.comparePassword(password);
            if(!isCorrectPassword){
                res.status(401).send('Please check the password')
            }else{
                const token = await user.getJWT();
                res.cookie('token',token,{
                    expires: new Date(Date.now()+8*3600000)
                });
                res.send('login successful');
            }
        }
        
    }catch(err){
        res.status(500).send('something went wrong'+err);
    }
});

authRouter.post('/logout',async(req,res)=>{
    try{
    res.cookie('token',null,{
        expires:new Date(Date.now())
    });
    res.send('user logged out successfully')
    }catch(err){
        res.send('something went wrong'+err);
    }
})

module.exports=authRouter;