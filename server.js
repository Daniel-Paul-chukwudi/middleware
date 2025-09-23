require('dotenv').config()
const express = require('express')
const PORT = process.env.PORT
const mongoose = require('mongoose')
const db = process.env.DB_URI
const userRouter =require ('./routes/userRouter')
const productRouter =require ('./routes/productRouter')
const cors = require('cors') 
const userModel = require('./models/userModel')
const jwt  =require('jsonwebtoken')

const app = express()

app.use(express.json())
app.use(userRouter)
app.use(productRouter) 

app.get("/",async (req,res)=>{
    try {
        
    // if (req.user){
    //     const getUser = await userModel.findById()
    //     res.status(200)
    // }
    // res.send("checking token")
    const checkToken = req.headers.authorization
    if(!checkToken){
        res.status(401).json("login required")
    }

    const token = req.headers.authorization.split(" ")[1]
    jwt.verify(token,"daniel",async(error,result)=>{// token in the authorization,secret key,callback
        if(error){
            res.status(400).json({
            error:error.message
        })
        }else{
            const checkUser = await userModel.findById(result.id)
            res.status(200).json({
                message:`welcome ${checkUser.fullName} we are happy to have you here`
            })
        }
    })
    // console.log("result",result);
    
    // console.log("token",token);
    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
    
})

app.use(cors())

mongoose.connect(db).then(()=>{
    console.log('database connected successfully');
    app.listen(PORT,()=>{
        console.log(`Server is running on PORT: ${PORT} yeahhhh boiiii`);   
    }) 
}).catch((error)=>{
    console.log('error connecting to Database',error.message);
})

