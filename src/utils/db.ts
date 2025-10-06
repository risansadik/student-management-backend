import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async () : Promise<void> => {
    try {
        
        await mongoose.connect(process.env.MONGO_URI as string,{
            dbName : "Students"
        })
        console.log(`DB connected successfully!`);
    } catch (error) {
        console.error(`Error connectiong DB : ${error}`);
        process.exit(1)
    }
}
