const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');

async function checkAndCreateAdmin() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Database connected');

        // Check if any admin exists
        const adminCount = await Admin.countDocuments();
        console.log(`📊 Total admins in database: ${adminCount}`);

        if (adminCount === 0) {
            console.log('🔧 No admin found. Creating default admin...');
            
            // Create default admin
            const defaultAdmin = new Admin({
                name: 'Super Admin',
                username: process.env.ADMIN_PHONE || '01341860370',
                password: process.env.ADMIN_PASSWORD || 'jagroto1468',
                phone: process.env.ADMIN_PHONE || '01341860370',
                role: 'Super Admin',
                isActive: true
            });

            await defaultAdmin.save();
            console.log('✅ Default admin created successfully!');
            console.log(`📱 Username: ${defaultAdmin.username}`);
            console.log(`🔑 Password: ${process.env.ADMIN_PASSWORD || 'jagroto1468'}`);
        } else {
            console.log('📋 Existing admins:');
            const admins = await Admin.find({}, 'name username phone role isActive').lean();
            admins.forEach((admin, index) => {
                console.log(`${index + 1}. Name: ${admin.name}, Username: ${admin.username}, Role: ${admin.role}, Active: ${admin.isActive}`);
            });
        }

        await mongoose.disconnect();
        console.log('✅ Database disconnected');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

checkAndCreateAdmin();