const express=require('express'); 
const cors=require('cors'); 

const userRoute=require('./routes/userroute');

const port=4000; 

const app=express(); 

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: false })); 

//register route 

app.use('/ejob5',userRoute);


app.get('/',(req,res)=>{
    res.send('Hello from JWT3 App Server');
});

app.listen(port,()=>{
    console.log(`server is running in the port ${port}`);
});

