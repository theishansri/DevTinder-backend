const auth= function(req,res,next){
    const token = req.body?.token || '';
    console.log(req.body,123);
    const isAuthenticated = token==='admin';
    if(!isAuthenticated){
        res.status(401).send({
            message:'login failed'
        })
    }else{
        next();
    }
}

const user = function(req,res,next){
    console.log(req.body,'12323');
    const token = req.body?.token || '';
    const isAuthenticated = token==='user';
    if(!isAuthenticated){
        res.status(401).send({
            message:'login failed'
        })
    }else{
        next();
    }
}
module.exports={
    auth,
    user
}