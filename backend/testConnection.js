const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('🧪 Testing MongoDB Connection...\n');

const testConnection = async () => {
  try {
    console.log('Connection string:', process.env.MONGODB_URI);
    
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ MongoDB connection successful!\n');
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    console.log('📁 Available collections:');
    if (collections.length === 0) {
      console.log('   No collections yet. Run "npm run seed" to create sample data.\n');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
      console.log('');
    }
    
    // Count documents
    const Product = require('./models/Product');
    const User = require('./models/User');
    const Order = require('./models/Order');
    
    const productCount = await Product.countDocuments();
    const userCount = await User.countDocuments();
    const orderCount = await Order.countDocuments();
    
    console.log('📊 Database Statistics:');
    console.log(`   Products: ${productCount}`);
    console.log(`   Users: ${userCount}`);
    console.log(`   Orders: ${orderCount}\n`);
    
    if (productCount === 0) {
      console.log('💡 Tip: Run "npm run seed" to populate the database with sample data.\n');
    } else {
      console.log('✨ Database is ready to use!\n');
    }
    
    await mongoose.connection.close();
    console.log('👋 Connection closed successfully.');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ MongoDB connection failed!\n');
    console.error('Error:', error.message, '\n');
    
    console.log('🔧 Troubleshooting steps:');
    console.log('1. Check if MongoDB is installed:');
    console.log('   mongod --version\n');
    console.log('2. Start MongoDB service:');
    console.log('   Windows: net start MongoDB');
    console.log('   Mac: brew services start mongodb-community');
    console.log('   Linux: sudo systemctl start mongod\n');
    console.log('3. Verify MongoDB is running:');
    console.log('   Windows: sc query MongoDB');
    console.log('   Mac/Linux: ps aux | grep mongod\n');
    console.log('4. Check connection string in .env file\n');
    console.log('For detailed setup instructions, see MONGODB_SETUP.md\n');
    
    process.exit(1);
  }
};

testConnection();
