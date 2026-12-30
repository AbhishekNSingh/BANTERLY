import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength: [8, 'Password must be at least 8 characters long'],
        select:false
    },
    bio:{
        type:String,
        default:"",
        maxLength:[160,"Bio cannot be longer than 30 characters"]
    },
    avatarUrl:{
        type:String,
        default:""
    },
    lastSeen:{
        type: Date,
    }
    
},{timestamps:true});


const userModel = mongoose.model("User",userSchema);
export default userModel;