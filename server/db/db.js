import mongoose from "mongoose";

const connectToDatabase = async () => {
    try {
        console.log("Connecting to MongoDB at", process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }
};

export default connectToDatabase;