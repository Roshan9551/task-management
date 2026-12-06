import mongoose from 'mongoose';
import config from "./index.js"
export const connectDB = async () => {
      try {
<<<<<<< HEAD
            await mongoose.connect(process.env.MONGODB_URI);
            console.log("Mongodb connected successfully");
=======
            const conn = await mongoose.connect(config.mongodb.url);
            console.log(`MongoDB Connected: ${conn.connection.host}`);
>>>>>>> origin/alisha
      } catch (error) {
            console.error('Error connecting to MongoDB:', error);
            process.exit(1);
      }
};
