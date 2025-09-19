const  cloudinary  = require('../config/cloudinary')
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
                // console.log("the files",file);
                
                response = await cloudinary.uploader.upload(file.path)
                babyList = {
                    publicId: response.public_id,
                    imageUrl: response.secure_url
                }
                list.push(babyList)
                // console.log(list);
                
                fs.unlinkSync(file.path)
            }
        }

        const products = productModel.create({
            productName,
            productImages:list
        })

        // await products.save()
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
                // await cloudinary.uploader.destroy(pd.publicId)
                console.log("the pd id",pd.publicId);
                console.log("files",files);
                
                fs.unlinkSync(files.path)
                
            }
            for (const file of files){
                response = await cloudinary.uploader.upload(file.path)
                babyList = {
                publicId: response.public_id,
                imageUrl: response.secure_url,
                };
                list.push(babyList);
                fs.unlinkSync(file.path)
            }

        }
        const data = {
        productName: productName ?? product.productName,
        productImages: list
        }


        const updatedProduct = await productModel.findByIdAndUpdate(product._id, data, { new: true });
        res.status(200).json({
        statusCode: true,
        statusText: "Updated",
        data: updatedProduct,
        });
        


    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }

}
// exports.updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { productName, productImages } = req.body;
    
//     const product = await productModel.findById(id);
//     if (!product) {
//       fs.unlinkSync(file.path);
//       return res.status(404).json({
//         statusCode: false,
//         statusText: "Not Found",
//         message: "Product not found",
//       });
//     }
//     const files = req.files;
//      let response;
//      let list = [];
//      let babyList = {};
//      if(files && files.length > 0){
//        for (const image of product.productImages) {
//         await cloudinary.uploader.destroy(image.publicId);
//        }
//        for (const file of files) {
//          response = await cloudinary.uploader.upload(file.path);
//          babyList = {
//            publicId: response.public_id,
//            imageUrl: response.secure_url,
//          };
//          list.push(babyList);
//          fs.unlinkSync(file.path);
//        }
//      }

//      const data = {
//        productName: productName ?? product.productName,
//        productImages: list
//      }


//     const updatedProduct = await productModel.findByIdAndUpdate(product._id, data, { new: true });
//     res.status(200).json({
//       statusCode: true,
//       statusText: "Updated",
//       data: updatedProduct,
//     });
//   } catch (error) {
//     res.status(500).json({
//       statusCode: false,
//       statusText: "Internal Server Error",
//       message: error.message,
//     });
//   }
// };