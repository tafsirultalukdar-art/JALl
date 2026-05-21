const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔄 Testing database connection...');
console.log('Database URL:', process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI, {
    family: 4,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000
})
.then(() => {
    console.log('✅ Database connected successfully!');
    
    // Test admin credentials
    console.log('\n📋 Admin Credentials:');
    console.log('Phone:', process.env.ADMIN_PHONE);
    console.log('Password:', process.env.ADMIN_PASSWORD);
    
    process.exit(0);
})
.catch(err => {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
});