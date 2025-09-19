const { cloudinary } = require('../config/cloudinary')
const productModel = require('../models/productModel')
const fs = require('fs')

exports.products = async (req,res)=>{
    try {
        const {productName}= req.body
        const files = req.files
        let response
        let list = []
        let babyList = {}

        if(files && files.length > 0){
            for (const file of files ) {
                response = await cloudinary.uploader.upload(file.path)
                babyList = {
                    publicId: response.public_id,
                    imageUrl: response.secure_url
                }
                list.push(babyList)
                fs.unlinkSync(file.path)
            }
        }

        const products = new productModel({
            productName,
            productImages:list
        })

        await products.save()
        res.status(201).json({
            message:"Products crested successfully",
            data:products
        })


    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}
exports.update = async (req,res)=>{
    try {
        const {productName,productImages}= req.body
        const id = req.params.id
        const product = await productModel.findById(id)
        const files = req.files
        let response
        let list = []
        let babyList = {}

        if(!product){
            res.status(404).json('product not found')
        }

        if(files && files.length > 0){
            for (const pd of product.productImages){
                // await cloudinary.uploader.destroy()
            }
        }
        const data = {

        }
        


    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }

}