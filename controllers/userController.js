const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')

exports.register = async (req,res)=>{
    try {
        const {fullName,email,password,age,phoneNumber} = req.body
        const existEmail = await userModel.findOne({email:email.toLowerCase()})
        const existPhone = await userModel.findOne({phoneNumber:phoneNumber})

        if(existEmail || existPhone){
            return res.status(400).json({
                message:"user already exists"
            })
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
            phoneNumber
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
};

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