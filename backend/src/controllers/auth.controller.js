import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/auth.service.js";
import { generateToken } from "../utils/token.js";
import { config } from "../config/config.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: config.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req, res) => {
  const { user } = await registerUser(req.body);
  const token = generateToken(user.id);
  res.cookie("token", token, cookieOptions);
  return res.status(201).json({
    success: true,
    user: user,
  });
};

export const login = async (req, res) => {
  const { user } = await loginUser(req.body);
  const token = generateToken(user.id);
  res.cookie("token", token, cookieOptions);
  return res.status(200).json({
    success: true,
    user: user,
  });
};

export const getMe = async(req,res) => {
    const {user} = await getCurrentUser(req.userId);
    return res.status(200).json({
        success:true,
        user:user
    })
}


export const logOut = (req,res) => {
    const {maxAge, ...options} = cookieOptions;
    res.clearCookie("token",options);
    return res.status(200).json({
        success: true,
        message:"logged out Successfully"
    })
}