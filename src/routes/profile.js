const express=require('express');
const profileRouter = express.Router();
const bcrypt = require('bcrypt');
const {auth} = require('../middleware/auth');
const {validatePassword,validateSignUpData} = require('../utils/validation');


profileRouter.get('/profile/view',auth,async(req,res)=>{
    try{
    const user = req.user
    if(!user){
        res.status(400).send('User not found');
    }
    res.send(user);
    }catch(err){
        res.status(500).send('something went wrong'+err);
    }
});

profileRouter.patch('/profile/edit',auth,async (req,res)=>{
    try{
        if(!validateSignUpData(req)){
            throw new Error('Invalid edit request');
        }
        const loggedInUser = req.user;
        Object.keys(req.body).forEach((key)=>loggedInUser[key]=req.body[key]);
        await loggedInUser.save();
        res.send({
            message:`${loggedInUser.firstName}, your profile has been updated`,
            data:loggedInUser
        });
    }catch(err){
        res.status(400).send("Error:"+err);
    }
});
profileRouter.patch('/profile/forgotPassword',auth,async(req,res)=>{
    try{
        if(!validatePassword(req)){
            throw new Error('Not a strong password');
        }
        const loggedInUser = req.user;
        loggedInUser['password']=await bcrypt.hash(req.body.password,10);
        await loggedInUser.save();
        res.send({
            message:'Password updated successfully',
            data:loggedInUser
        })
    }catch(err){
        res.status(500).send('Something went wrong'+err);
    }
})
module.exports=profileRouter;