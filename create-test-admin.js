const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Admin model
const adminSchema = new mongoose.Schema({
    name: { type: String, required: true },
    nickname: { type: String, trim: true, maxlength: 50 },
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 4 },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    role: { type: String, enum: ['Super Admin', 'Sub Admin'], default: 'Sub Admin' },
    isActive: { type: Boolean, default: true },
    profilePicture: { type: String, default: 'default-avatar.png' },
    permissions: { type: [String], default: [] }
}, { timestamps: true });

const Admin = mongoose.model('Admin', adminSchema);

async function createTestAdmin() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ username: process.env.ADMIN_PHONE || '01341860370' });
        if (existingAdmin) {
            console.log('Default admin already exists');
            console.log('Username:', process.env.ADMIN_PHONE || '01341860370');
            console.log('Password:', process.env.ADMIN_PASSWORD || 'jagroto1468');
            return;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'jagroto1468', salt);

        // Create default admin
        const defaultAdmin = new Admin({
            name: 'Library Admin',
            username: process.env.ADMIN_PHONE || '01341860370',
            password: hashedPassword,
            phone: process.env.ADMIN_PHONE || '01341860370',
            email: 'admin@jagrotolibrary.com',
            role: 'Super Admin',
            isActive: true
        });

        await defaultAdmin.save();
        console.log('✅ Default admin created successfully!');
        console.log('Username:', process.env.ADMIN_PHONE || '01341860370');
        console.log('Password:', process.env.ADMIN_PASSWORD || 'jagroto1468');

    } catch (error) {
        console.error('Error creating test admin:', error);
    } finally {
        mongoose.connection.close();
    }
}

createTestAdmin();