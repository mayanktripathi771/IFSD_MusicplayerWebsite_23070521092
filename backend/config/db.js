import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 20000, // 20s timeout for server selection
      socketTimeoutMS: 45000, // 45s socket timeout
      // Use the new unified topology (mongoose default) and retryWrites
      // Mongoose handles reconnection automatically; these options help stability
      maxPoolSize: 10
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ MongoDB Connection Error: ${errorMessage}`);
    console.error('\n📝 To fix this:');
    console.error('   1. Install MongoDB: https://www.mongodb.com/try/download/community');
    console.error('   2. Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas');
    console.error('   3. Update MONGODB_URI in backend/.env file');
    console.error('\n⚠️  Server will continue but database operations will fail.\n');
    // Don't exit - let server run so user can see the error
  }
};

export default connectDB;