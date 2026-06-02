const RC=require('../controllers/registerController'); 
const LC=require('../controllers/loginController'); 
const TC=require('../controllers/Tokencontroller'); 
const AC=require('../controllers/Authcontroller');

const express=require('express');

const router=express.Router(); 

router.get('/',(req,res)=>{
    res.send("User Route is working");
}) 

router.post('/addstud',RC); 

router.post('/login',LC); 

router.post('/refresh',TC.tokenrefresh); 

router.get('/finduser/:uid',AC.srchinfo);


module.exports=router;