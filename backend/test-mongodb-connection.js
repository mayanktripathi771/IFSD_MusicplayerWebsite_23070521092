import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file
dotenv.config({ path: join(__dirname, '.env') });

const testConnection = async () => {
  console.log('🔍 Testing MongoDB Connection...\n');
  
  // Check if MONGODB_URI exists
  const mongoURI = process.env.MONGODB_URI;
  
  if (!mongoURI) {
    console.error('❌ MONGODB_URI not found in .env file');
    process.exit(1);
  }
  
  // Mask password in connection string for display
  const maskedURI = mongoURI.replace(/:([^:@]+)@/, ':***@');
  console.log(`📝 Connection String: ${maskedURI}\n`);
  
  console.log('⏳ Attempting to connect...\n');
  
  try {
    // Attempt connection
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ SUCCESS! MongoDB Connected!\n');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    console.log(`   Ready State: ${conn.connection.readyState === 1 ? 'Connected' : 'Not Connected'}\n`);
    
    // Test a simple operation
    try {
      const collections = await conn.connection.db.listCollections().toArray();
      console.log(`📊 Collections found: ${collections.length}`);
      if (collections.length > 0) {
        console.log(`   Collections: ${collections.map(c => c.name).join(', ')}`);
      }
    } catch (err) {
      console.log('   (Could not list collections, but connection is working)');
    }
    
    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Connection test completed successfully!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ CONNECTION FAILED!\n');
    console.error(`Error Type: ${error.name}`);
    console.error(`Error Message: ${error.message}\n`);
    
    if (error.message.includes('authentication failed') || error.name === 'MongoServerError') {
      console.error('🔐 Authentication Error:');
      console.error('   - Check your username and password');
      console.error('   - Make sure the database user exists in MongoDB Atlas');
      console.error('   - Verify the password is correct');
      console.error('   - Special characters in password may need URL encoding\n');
    } else if (error.message.includes('timeout') || error.message.includes('buffering')) {
      console.error('⏱️  Timeout Error:');
      console.error('   - Check Network Access in MongoDB Atlas');
      console.error('   - Make sure "Allow Access from Anywhere" (0.0.0.0/0) is enabled');
      console.error('   - Or add your current IP address to the whitelist\n');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('DNS')) {
      console.error('🌐 DNS/Network Error:');
      console.error('   - Check your internet connection');
      console.error('   - Verify the cluster address is correct\n');
    } else {
      console.error('❌ Error Details:');
      console.error(`   ${error.message}\n`);
    }
    
    console.error('💡 Troubleshooting Steps:');
    console.error('   1. Go to MongoDB Atlas → Network Access');
    console.error('   2. Click "Add IP Address" → "Allow Access from Anywhere"');
    console.error('   3. Verify Database Access → User exists and password is correct');
    console.error('   4. Check connection string format in .env file\n');
    
    process.exit(1);
  }
};

// Run the test
testConnection();

