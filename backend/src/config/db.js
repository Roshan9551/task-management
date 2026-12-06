import mongoose from 'mongoose';
import config from "./index.js"
export const connectDB = async () => {
      try {
            const conn = await mongoose.connect(config.mongodb.url);
            console.log(`MongoDB Connected: ${conn.connection.host}`);
      } catch (error) {
            console.error('Error connecting to MongoDB:', error);
            process.exit(1);
      }
};
