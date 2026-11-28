const jwt= require('jsonwebtoken');
const {userModel:User} = require('../models/user');


async function auth(req,res,next){
    try{
    const {token} = req.cookies;
    if(!token){
        res.status(401).send('Unauthorized user');
    }
    const decodedValue = await jwt.verify(token,process.env.SECRET_KEY);
    const {_id} = decodedValue;
    const user = await User.findById({_id});
    if(!user){
        res.status(400).send('User not found');
    }
    req.user=user;
    next();
    }catch(err){
        res.status(500).send('something went wrong'+err);
    }

}
module.exports={
    auth,
}