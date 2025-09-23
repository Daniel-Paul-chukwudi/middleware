const mongoose = require('mongoose')


const productSchema = new mongoose.Schema({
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

const productModel = mongoose.model('products',productSchema)

module.exports = productModel