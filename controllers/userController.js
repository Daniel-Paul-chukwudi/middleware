const userModel = require('../models/userModel')
const cloudinary = require('../config/cloudinary')
const bcrypt = require('bcrypt')
let response;
const fs = require('fs')

exports.register = async (req,res)=>{
    try {
        const {fullName,email,password,age,phoneNumber} = req.body
        const file = req.file // if there are multiple images or files you use req.files
        console.log(file);
        
        const existEmail = await userModel.findOne({email:email.toLowerCase()})
        const existPhone = await userModel.findOne({phoneNumber:phoneNumber})
        
        //the multer creates the image in your local storage before you use cloud to uplaod it
        console.log(cloudinary);
        
        if(existEmail || existPhone){
            fs.unlinkSync(file.path) 
            return res.status(400).json({
                message:"user already exists"
            })
        }
        if (file && file.path ){
            response = await cloudinary.uploader.upload(file.path) // this uplaods the image
            console.log("cloud response",response);
            
            fs.unlinkSync(file.path)// this deletes it from your local storage since it has been uplaoded
            
        }
        //this is to encrypt our password
        console.log(password);
        const saltRounds = await bcrypt.genSalt(10)//level of security but more is not always better
        console.log(saltRounds);
        const hashPassword = await bcrypt.hash(password,saltRounds)
        console.log(hashPassword);
        

        const user = new userModel({
            fullName,
            email,
            password:hashPassword,
            age,
            phoneNumber,
            profilePicture:{
                publicId:response.public_id,
                imageUrl:response.secure_url
            }
        })

        await user.save()

        res.status(201).json({
            message:"user created ",
            data:user
        })
        console.log(user);
        

    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}


exports.update = async (req,res)=>{
    try {
        const{fullName,age} = req.body
        const id = req.params.id
        const file = req.file
        let response
        const user = await userModel.findById(id)

        if(!user){
            return res.status(404).json('User not found')
        
        }

        if(file && file.path){
            await cloudinary.uploader.destroy(user.profilePicture.publicId)
            response = await cloudinary.uploader(file.path)
            fs.unlinkSync(file.path)
        }

        const userData = {
            fullName: fullName ?? user.fullName,
            age: age ?? user.age,
            profilePicture:{
                imageUrl:response.secure_url,
                publicId:response.public_id
            }
        }

        const newData = Object.assign(user, userData)
        const update = await userModel.findByIdAndUpdate(user._id,newData,{new: true})

        res.status(200).json({
            message:"user updated successfully",
            data:update
        })


    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            errot:error.message
        })
    }
}

// get one

exports.getOne = async (req, res)=>{
    try {
        const {id} = req.params;
    const user = await userModel.findById(id);
    if (!user){
       return res.status(404).json({
            message: `user with id ${id} not found`
        })

    }
    res.status(200).json({
        message: `user with id ${id} found`,
        data: user

    })
    } catch (error) {
        res.status(500).json({
            message: `internal server error`,
            error: error.message
        })
    }
}