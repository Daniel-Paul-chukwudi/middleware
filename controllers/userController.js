const userModel = require('../models/userModel')
const cloudinary = require('../config/cloudinary')
const bcrypt = require('bcrypt')
const {html,html2} = require('../middleware/signUp')
let response;
const fs = require('fs')
const {sendMail} = require('../middleware/email');
const jwt = require('jsonwebtoken');
const { error } = require('console');


exports.register = async (req,res)=>{
    try {
        const {fullName,email,password,age,phoneNumber} = req.body
        const file = req.file // if there are multiple images or files you use req.files
        // console.log(file);
        
        const existEmail = await userModel.findOne({email:email.toLowerCase().trim()})
        const existPhone = await userModel.findOne({phoneNumber:phoneNumber})
        
        //the multer creates the image in your local storage before you use cloud to uplaod it
        // console.log(cloudinary);
        
        // if(existEmail || existPhone){
        //     fs.unlinkSync(file.path) 
        //     return res.status(400).json({
        //         message:"user already exists"
        //     })
        // }
        if (file && file.path ){
            response = await cloudinary.uploader.upload(file.path) // this uplaods the image
            // console.log("cloud response",response);
            
            fs.unlinkSync(file.path)// this deletes it from your local storage since it has been uplaoded
            
        }
        //this is to encrypt our password
        // console.log(password);
        const saltRounds = await bcrypt.genSalt(10)//level of security but more is not always better
        // console.log(saltRounds);
        const hashPassword = await bcrypt.hash(password,saltRounds)
        // console.log(hashPassword);
        

        const user = new userModel({
            fullName,
            email,
            password:hashPassword,
            age,
            phoneNumber,
            // profilePicture:{
            //     publicId:response.public_id,
            //     imageUrl:response.secure_url
            // }
        })

        await user.save()
        const subject = `Hello user ${fullName} kindly verify your email`
        const link = `${req.protocol}://${req.get("host")}/api/v1/verify/${user._id}`
        const text = `Hello ${fullName} welcome , verify with the link ${link}`
        console.log(email);
        //const link = `${req.protocol}://${req.get("host")}/api/v1/reset/${Echeck._id}/${checkEmail.token}`

        //nodemailer
        //twillo
        await sendMail({
            to:email,
            subject,
            html:html(link,user.fullName)
            
           
        }).then(()=>{console.log("mail sent");
        }).catch((e)=>{
            console.log(e);
            
        })
       
        res.status(201).json({
            message:"user created ",
            data:user
        })
        // console.log(user);
        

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

exports.verifyUser = async (req,res)=>{
    
    console.log(req.protocol);
    console.log(req.get('host'));


    try {
        const id = req.params.id
        const checkUser = await userModel.findById(id)
        if(!checkUser){
            return res.status(404).json("user not found")
        }

        
        if(checkUser.isVerified){
            return res.status(404).json("Email already verified")
        }

        await userModel.findByIdAndUpdate(id,{isVerified:true}),{new:true}
        res.redirect(link)
        // res.status(200).json("Email verified successfully")

    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }


}

exports.getall = async (req,res)=>{
    // const id = req.params.id

    const users = await userModel.find()
    res.status(200).json({
        message:"yeahhhh",
        data:users
    })
}

//token based or session based verification
//jwt.io to check what is in a token
//npm i jsonwebtoken
exports.login = async (req,res)=>{
    try {
        const {email,password} = req.body//req.body destructuring
        const checkUser = await userModel.findOne({email:email.toLowerCase().trim()})//check if the email exists

        //if the passord you gave is the same with the one in the db
        const checkPassword = await bcrypt.compare(password,checkUser.password)

        // if(!checkUser || !checkPassword){
        //     return res.status(400).json("invalid credentials")

        // }
        if(!checkUser){//email checker
            return res.status(400).json("invalid email")

        }
        if(!checkPassword){//password checker
            return res.status(400).json("invalid password")

        }

        //generate a token for the user
        const token = jwt.sign({id:checkUser._id},"daniel",{expiresIn:"1d"})//what you are storing,secretkey ,duration

        //response
        res.status(200).json({
            message:"login successful",
            data: checkUser,token
        })

    } catch (error) {
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}

exports.forgotPassword = async (req,res)=>{
    try {
        const {email} = req.body

    const Echeck = await userModel.findOne({email:email.toLowerCase().trim()})//check if the email exists

    if(!Echeck){//email checker
        return res.status(400).json("email does not exist")
    }

    const subject = "password reset verification"//subject of the email
    const token = jwt.sign({id:Echeck._id},"suliyat",{expiresIn:"2m"})//token generation
    checkEmail.token = token//assigning the value of the token to the user token key

    const link = `${req.protocol}://${req.get("host")}/api/v1/reset/${token}`//building the link in the mail


    await sendMail({//making use of the send mail function to send the mail to the user
            to:email,
            subject,
            html:html2(link,Echeck.fullName)//the html file that will be displayed in the mail
            
           
        }).then(()=>{console.log("mail sent");//successful mail check
        }).catch((e)=>{//error checker and catcher
            console.log(e.message);
            
        })
    res.status(200).json("check your email for further instructions")//rsponse message
    } catch (error) {//error checker and catcher
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}

exports.changePassword  = async (req,res)=>{
    try {
        const {newPassword,confirmPassword} = req.body
        if(newPassword !== confirmPassword){//check if the both passwords match
            return res.status(400).json({
                message:"passwords do not match"
            })
        }
        const salt = await bcrypt.genSalt(10)//salt generation for encryption
        const hashpassword = await bcrypt.hash(newPassword,salt)//password encryption

        const user  =await userModel.findById(req.params.id)//find the target user
        console.log(user);//console log i.e to view in the terminal

        jwt.verify(user.token,"suliyat",async(error,result)=>{//check and verify the user token
            if(error){
                console.log(error);
                return res.status(400).json({
                    message:"Email expired"
                })
                
            }else{
                await userModel.findByIdAndUpdate(result.id,{password:hash,token:null},{new:true})
                //update the password then update the new value of token
                res.status(200).json({//response
                    message:"password successfully changed"
                })
            }
        })
        



    } catch (error) {//error checker and catcher
        res.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }
}