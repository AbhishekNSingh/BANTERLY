
import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import ApiError from "../utils/ApiError.js";



export const registerUser = async ({name,email,password}) =>{
    const alreadyExist = await userModel.findOne({email:email});
    if(alreadyExist){
        throw new ApiError(409, "User already exists");
    }

    const hash = await bcrypt.hash(password,10);
    let user;
    try {

        user = await userModel.create({name,email,password:hash})
        
    } catch (error) {
        if (error.code === 11000) throw new ApiError(409, "Email already registered");
        throw(error);
    }

    return {
        user:{
            id:user._id,
            name:name,
            email:email
        }
    }

}

export const loginUser = async({email,password}) => {
    const user =  await userModel.findOne({ email }).select("+password");

    if(!user || !(await bcrypt.compare(password, user.password))){
        throw new ApiError(401, "Wrong email or password");
    }
    return {
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    }
}

export const getCurrentUser = async(userId) =>{
    const user = await userModel.findById(userId);
    if(!user){
        throw new ApiError(404,"no user Logged in");
    }
    return{
        user
    }
}