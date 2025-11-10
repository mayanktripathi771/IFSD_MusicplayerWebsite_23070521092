import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

const testConnection = async () => {
  console.log('🔍 Testing MongoDB Connection (Direct Method)...\n');
  
  const mongoURI = process.env.MONGODB_URI;
  
  if (!mongoURI) {
    console.error('❌ MONGODB_URI not found');
    process.exit(1);
  }
  
  console.log('📝 Testing connection...\n');
  
  try {
    // Try with longer timeout and different options
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000,
    });
    
    console.log('✅ SUCCESS! Connected to MongoDB!\n');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    
    await mongoose.connection.close();
    process.exit(0);
    
  } catch (error) {
    console.error('❌ CONNECTION FAILED!\n');
    console.error(`Error: ${error.message}\n`);
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('querySrv')) {
      console.error('🚨 NETWORK ACCESS ISSUE\n');
      console.error('This error means MongoDB Atlas is blocking your connection.\n');
      console.error('📋 VERIFY IN MONGODB ATLAS:\n');
      console.error('1. Go to: https://cloud.mongodb.com/');
      console.error('2. Click "Network Access" (left sidebar)');
      console.error('3. Check if you see "0.0.0.0/0" in the list');
      console.error('4. Status MUST be "Active" (green checkmark)');
      console.error('5. If NOT there, click "Add IP Address" → "Allow Access from Anywhere"');
      console.error('6. Wait 2-3 minutes after adding\n');
      console.error('💡 If 0.0.0.0/0 is there but still not working:');
      console.error('   - Make sure you\'re in the CORRECT project');
      console.error('   - Check if cluster name matches: cluster0.lztmwsf');
      console.error('   - Try deleting and re-adding 0.0.0.0/0');
    }
    
    process.exit(1);
  }
};

testConnection();

