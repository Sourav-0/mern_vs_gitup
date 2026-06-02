const User=require('../models/userModel'); 
const bcrypt=require('bcryptjs'); 

const registerController=(req,res)=>{
   const {name,email,password}=req.body;
   // Check if email already exists
   User.findOne({email}).then(user=>{
       if(user){
           return res.status(200).json({message:"User already exists"});
       }
       const salt = bcrypt.genSaltSync(10);
       const newUser=new User({
           name,
           email,
           password:bcrypt.hashSync(password,salt)
       });
       newUser.save().then(()=>{
           res.status(200).json({message:"User registered successfully"});
       }).catch(err=>{
           res.status(500).json({message:"Internal server error"});
       });
   });
}

module.exports=registerController;