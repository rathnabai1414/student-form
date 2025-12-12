const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Testing MongoDB Connection...\n');
console.log('MongoDB URI:', process.env.MONGODB_URI);
console.log('');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connection Successful!\n');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🔗 Host:', mongoose.connection.host);
    console.log('📍 Port:', mongoose.connection.port);
    console.log('');
    
    mongoose.connection.db.listCollections().toArray((err, collections) => {
      if (err) {
        console.error('❌ Error listing collections:', err);
      } else {
        console.log('📁 Collections in database:');
        if (collections.length === 0) {
          console.log('   (No collections yet - they will be created when you add data)\n');
        } else {
          collections.forEach(col => {
            console.log(`   ✓ ${col.name}`);
          });
          console.log('');
        }
      }
      mongoose.connection.close();
      console.log('✅ Test completed successfully!\n');
      process.exit(0);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Failed!\n');
    console.error('Error:', err.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure MongoDB is running');
    console.log('   2. Check if port 27017 is accessible');
    console.log('   3. Verify MONGODB_URI in .env file\n');
    process.exit(1);
  });