const express = require('express');
const { auth } = require('../middleware/auth');
const userRouter = express.Router();
const ConnectionRequest = require('../models/connectionRequest');
const {userModel:User} = require('../models/user');

const USER_SAFE_DATA="firstName lastName photoUrl age skills";
userRouter.get('/user/requests/received',auth,async(req,res)=>{
    try{
        const loggedInUser = req.user;
        const connectionRequest = await ConnectionRequest.find({
            toUserId:loggedInUser._id,
            status:'interested'
        }).populate("fromUserId",["firstName","lastName","photoUrl","age","skills"]);
        if(!connectionRequest){
            res.status(404).send({
                message:'No requests received'
            })
        }

        res.json({message:'Data fetched successfully',data:connectionRequest})

    }catch(err){
        res.status(500).send('something went wrong'+err.message);
    }
});

userRouter.get('/user/requests/connections',auth,async(req,res)=>{
    try{
        const loggedInUser = req.user;
        const connections = await ConnectionRequest.find({
            $or:[
            {toUserId:loggedInUser._id,status:'accepted'},
            {fromUserId:loggedInUser._id,status:'accepted'}    
            ],
        }).populate('fromUserId',USER_SAFE_DATA).
            populate('toUserId',USER_SAFE_DATA);
         if(!connectionRequest){
            res.status(404).send({
                message:'No connections'
            })
        }
        const data =connections.map((row)=>{
            if(row.fromUserId._id.toString()===loggedInUser._id){
                return row.toUserId;
            }
            return row.fromUserId;
        });
        res.send({
            message:'fetched connections',
            data
        })
    }catch(err){
        res.status(500).send('something went wrong'+err.message);
    }
});

userRouter.get('/feed',auth,async(req,res)=>{
    try{
        const loggedInUser = req.user;
        const page = parseInt(req.query.page)||1;
        let limit =parseInt(req.query.limit)||10;
        limit = limit>50?50:limit;
        const skip = (page-1)*limit;
        const connectionRequests = await ConnectionRequest.find({
            $or:[
                {fromUserId:loggedInUser._id},
                {toUserId:loggedInUser._id}
            ]
        }).select("fromUserId toUserId");
        const hideUserFromFeed = new Set();

        connectionRequests.forEach((requests)=>{
            hideUserFromFeed.add(requests.fromUserId.toString());
            hideUserFromFeed.add(requests.toUserId.toString());
        });
        const users = await User.find({
            $and:[
            {_id:{$nin:Array.from(hideUserFromFeed)}},
            {_id:{$ne:loggedInUser._id}}                
            ]
        }).select(USER_SAFE_DATA).skip(skip).limit(limit);
        res.send({data:users});
    }catch(err){
        res.status(500).send('something went wrong'+err.message);
    }
})

module.exports=userRouter;