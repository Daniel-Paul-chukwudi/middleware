require('dotenv').config()
const express = require('express')
const PORT = process.env.PORT
const mongoose = require('mongoose')
const db = process.env.DB_URI
const userRouter =require ('./routes/userRouter')
const productRouter =require ('./routes/productRouter')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(userRouter)
app.use(productRouter)

app.use(cors())

mongoose.connect(db).then(()=>{
    console.log('database connected successfully');
    app.listen(PORT,()=>{
        console.log(`Server is running on PORT: ${PORT} yeahhhh boiiii`);   
    }) 
}).catch((error)=>{
    console.log('error connecting to Database',error.message);
})

