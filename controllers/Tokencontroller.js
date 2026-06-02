const User=require('../models/userModel');  
const jwt=require('jsonwebtoken'); 
const dotenv=require('dotenv'); 
const Tokencontroller={ 

    tokenrefresh:async(req,res)=>{
         try 
         {
            const {email}=req.body; 
            const result=await User.findOne({email});  
            if(!result)
            {
                res.status(200).json({msg:"Invalid email id"});
            }
            else 
            {
                dotenv.config(); 
                const token_secret=process.env.TOKEN_SECRET;
                const token=jwt.sign({email:result.email},token_secret,{ expiresIn: '1800s' }); 
                res.status(200).json({msg:"Token refreshed successfully",token:token});
            }
            }
            catch(err)
            {
                console.log(err);
            }
    }

}

module.exports=Tokencontroller;