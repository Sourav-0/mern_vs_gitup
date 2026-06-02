const User=require('../models/userModel');  
const jwt=require('jsonwebtoken'); 
const dotenv=require('dotenv');  
const Authcontroller={ 

    srchinfo:(req,res)=>{
         try 
         {
                const {uid}=req.params;  
                //fetch the jwt token from request header 
                const authHeader = req.headers["authorization"];
                console.log(authHeader); 
                var token="";
                if(authHeader!=undefined)
                {
                token = authHeader.split(" ")[1]
                }
                else 
                {
                res.status(400).json({msg:'token is empty'});
                } 
                //authentication of jwt token    
                dotenv.config();
                jwt.verify(token,process.env.TOKEN_SECRET,async(err)=>{
                        try 
                        {
                           if (err) throw new Error("Token is invalid !"); 
                            const data=await User.findById(uid); 
                            if(data)
                            {
                                res.status(200).json({info:data});
                            }
                            else 
                            {
                                res.status(200).json({msg:'User not found'});
                            }
                        }
                        catch(err)
                        {
                            console.log(err);
                            res.status(200).json({msg:'Token is invalid !'});
                        }
                })
         }
         catch(err)
         {
            console.log(err);
         }
    }
}
module.exports=Authcontroller;