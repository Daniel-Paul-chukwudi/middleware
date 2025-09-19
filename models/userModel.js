const mongoose = require('mongoose')
const { boolean } = require('webidl-conversions')


const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true,
        trim:true
    },
    profilePicture:{
        imageUrl:{
            type:String,
        },
        publicId:{
            type:String,
        }
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    token:{
        type:String,
        required:true
    }
},{timestamps:true})

const userModel = mongoose.model("users",userSchema)
module.exports = userModel