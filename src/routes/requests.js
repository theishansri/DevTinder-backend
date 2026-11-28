const express = require('express');
const connectionRequests = express.Router();
const {auth} = require('../middleware/auth');
const ConnectionRequest = require('../models/connectionRequest');
const {userModel:User} = require('../models/user');
const { default: mongoose } = require('mongoose');


connectionRequests.post('/request/send/:status/:toUserId',auth,async(req,res)=>{
    try{
        const {user:fromUserId} = req;
        const {status,toUserId} = req.params;
        const connectionRequest = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        });
        const allowedStatus = ['interested','ignored'];
        if(!allowedStatus.includes(status)){
            // throw new Error('Not a valid status');
            res.status(500).send({
                message:`invalid status ${status}`
            })
        }
        
        if(!mongoose.isObjectIdOrHexString(toUserId)){
            res.status(400).send({
                message:"Not a valid userId"
            })
        }
        const checkIfToUserIdExists = await User.findById(toUserId);
        if(!checkIfToUserIdExists){
            res.status(404).send({
                message:"User doesnot exists"
            })
        }
        const checkIfExistingConnectionRequest = await ConnectionRequest.findOne({
            $or:[
                {fromUserId,toUserId},
                {fromUserId:toUserId,toUserId:fromUserId}
            ]
        })
        if(checkIfExistingConnectionRequest){
            return res.status(400).send({
                message:'Connection request already exists!!!'
            });
        }
        const data=await connectionRequest.save();
        console.log('23123123');
        res.send({
            message:req.user.firstName+" is "+status+" in "+checkIfToUserIdExists.firstName,
            data
        });

    }catch(err){
        res.status(400).send('Something went wrong'+err);
    }
});

connectionRequests.post('/request/review/:status/:requestId',auth,async (req,res)=>{
    try{
    const {user} = req;
    const {status,requestId} = req.params;
    const allowedStatus = ['accepted','ignored'];
    if(!allowedStatus.includes(status)){
        res.status(400).send('Invalid status')
    };

    if(!mongoose.isObjectIdOrHexString(requestId)){
            res.status(400).send({
                message:"Not a valid userId"
            })
    }
    const connectionRequest = await ConnectionRequest.findOne({
        _id:requestId,
        toUserId:user._id,
        status:'interested'
    })
    if(!connectionRequest){
        res.status(404).send({
            message:"connection request not found"
        })
    };
    connectionRequest.status = status;
    
    const data = await connectionRequest.save();
    res.send({
        message:'Connection request '+status,
        data
    })
    }catch(err){
        res.status(400).send('Something went wrong'+err);
    }

})

module.exports=connectionRequests;