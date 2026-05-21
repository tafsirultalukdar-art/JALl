#!/usr/bin/env node

/**
 * জাগ্রত আছিম গ্রন্থাগার - Admin Setup Script
 * Admin login সমস্যা সমাধানের জন্য
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');

async function setupAdmin() {
    try {
        console.log('🚀 Setting up admin for জাগ্রত আছিম গ্রন্থাগার...');
        
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const adminPhone = process.env.ADMIN_PHONE || '01341860370';
        const adminPassword = process.env.ADMIN_PASSWORD || 'jagroto1468';

        // Check if admin exists
        let admin = await Admin.findOne({ username: adminPhone });
        
        if (admin) {
            console.log('ℹ️  Admin already exists, updating password...');
            
            // Update password
            const salt = await bcrypt.genSalt(10);
            admin.password = await bcrypt.hash(adminPassword, salt);
            admin.isActive = true;
            await admin.save();
            
            console.log('✅ Admin password updated!');
        } else {
            console.log('📝 Creating new admin...');
            
            // Create new admin
            admin = new Admin({
                name: 'Library Admin',
                username: adminPhone,
                password: adminPassword, // Will be hashed by pre-save hook
                phone: adminPhone,
                email: 'admin@jagrotolibrary.com',
                role: 'Super Admin',
                isActive: true
            });
            
            await admin.save();
            console.log('✅ New admin created!');
        }

        console.log('\n📋 Admin Login Credentials:');
        console.log('='.repeat(30));
        console.log(`Username: ${adminPhone}`);
        console.log(`Password: ${adminPassword}`);
        console.log('='.repeat(30));
        console.log('\n🌐 Login URL: http://localhost:3002/admin/index.html');
        
        // Test login endpoint
        console.log('\n🔍 Testing admin login endpoint...');
        const testResponse = await testAdminLogin(adminPhone, adminPassword);
        if (testResponse.success) {
            console.log('✅ Admin login endpoint working correctly!');
        } else {
            console.log('❌ Admin login test failed:', testResponse.error);
        }

    } catch (error) {
        console.error('❌ Error setting up admin:', error.message);
    } finally {
        mongoose.connection.close();
    }
}

async function testAdminLogin(username, password) {
    try {
        const admin = await Admin.findOne({ username }).select('+password');
        if (!admin) {
            return { success: false, error: 'Admin not found' };
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return { success: false, error: 'Password mismatch' };
        }

        if (!admin.isActive) {
            return { success: false, error: 'Admin account inactive' };
        }

        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// CLI interface
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
    console.log('জাগ্রত আছিম গ্রন্থাগার - Admin Setup');
    console.log('Usage: node setup-admin.js');
    console.log('');
    console.log('This script will:');
    console.log('- Create or update admin account');
    console.log('- Use credentials from .env file');
    console.log('- Test login functionality');
    process.exit(0);
}

setupAdmin();

module.exports = { setupAdmin, testAdminLogin };