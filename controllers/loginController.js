const User=require('../models/userModel'); 
const bcrypt=require('bcryptjs'); 
const jwt=require('jsonwebtoken'); 
const dotenv=require('dotenv'); 

const loginController=async(req,res)=>{ 

    const { email, password } = req.body;

  //login checking for email id  

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(200).json({
      success: false,
      message: "User email is invalid",
    });
  }

  //checking for password 
  
  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return res.status(200).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  // if user is authenticated generate the jwt token 
  //read the token_secret from .env file

  dotenv.config();  //loads the content of .env file into process.env by default in object notation 
  const token_secret=process.env.TOKEN_SECRET;
  const token=jwt.sign({email:user.email},token_secret,{ expiresIn: '1800s' });
  //sign(data to hash in the token,token_secret,expiry time)


  res.status(200).json({
    success: true,
    message: "User logged in successfully",
    token:token
  });
        
}

module.exports=loginController;
