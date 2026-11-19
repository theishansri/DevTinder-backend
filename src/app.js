
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/database');
const {userModel:User} = require('./models/user');

const app = express();

app.use(express.json());


app.post('/signup',(req,res)=>{
    

    const user = new User(req.body);
    user.save().then(()=>{
        res.send('user saved');
    }).catch((err)=>{
        console.log('user saving not successful');
        console.log(err);
        res.send(err);
    });

})
app.get('/user',async (req,res)=>{
    const {emailId} =req.body;
    const user = await User.find({emailId});
    if(user.length===0){
        res.status(404).send('user not found')
    }
    res.send(user);
})
app.get('/feed',async (req,res)=>{
    try{
        const users = await User.find({});
        res.send(users);
    }catch(err){
        res.status(500).send('something went wrong');
    }
});

app.delete('/user',async (req,res)=>{
    try{
    const {userId} = req.body;
    const user = await User.findByIdAndDelete(userId);
    res.send(`user ${userId} deleted`);
    }catch(err){
        res.status(500).send('something went wrong');
    }
});
app.patch('/user/:userId',async (req,res)=>{
    try{
        const {userId} = req.params;
        console.log(userId,123)
        const data = req.body;
        const ALLOWED_UPDATES=['userId','photoUrl','about','gender','age','skills'];
        const isUpdateAllowed=Object.keys(data).every((k)=>ALLOWED_UPDATES.includes(k));
        if(!isUpdateAllowed){
            res.status(500).send('Update not allowed');
        }
        
        await User.findByIdAndUpdate({_id:userId},data,{
            returnDocument:'after',
            runValidators:true
        });
        res.send('updated');

    }catch(err){
        res.status(500).send('something went wrong'+err);
    }
})

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();