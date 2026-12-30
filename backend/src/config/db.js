import mongoose from "mongoose";
import {config} from "./config.js";


const connectDb = async () => {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("MONGO CONNECTED")
    } catch (error) {
        throw error;
    }
}

export default connectDb;