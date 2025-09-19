const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
    productImages:[{
        imageUrl:{
            type:String,
            required:true
        },
        publicId:{
            type:String,
            required:true
        }
    }],
    productName:{
        type:String,
        required:true,
        trim:true,
        unique:true
    }
})