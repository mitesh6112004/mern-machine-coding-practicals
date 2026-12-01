import config from "./config.js";
import mongoose from "mongoose";


const connectDB = async() => {
    try {
        const conn = await mongoose.connect(config.MONGO_URI);
        console.log(`MongoDB Connection: ${conn.connection.host}`);
        
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        process.exit(0);
    }
}

export default connectDB;