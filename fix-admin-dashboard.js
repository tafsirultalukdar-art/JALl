#!/usr/bin/env node

/**
 * Admin Dashboard Fix Script
 * জাগ্রত আছিম গ্রন্থাগার
 */

const mongoose = require('mongoose');
require('dotenv').config();

const MemberApplication = require('./models/MemberApplication');
const Member = require('./models/Member');

async function fixAdminDashboard() {
    try {
        console.log('🔧 Fixing Admin Dashboard Issues...');
        
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Check if we have sample data
        const pendingCount = await MemberApplication.countDocuments({ status: 'Pending' });
        const memberCount = await Member.countDocuments();
        
        console.log(`📊 Current Data:`);
        console.log(`   - Pending Applications: ${pendingCount}`);
        console.log(`   - Total Members: ${memberCount}`);

        // Create sample data if none exists
        if (pendingCount === 0) {
            console.log('📝 Creating sample pending application...');
            
            const sampleApp = new MemberApplication({
                fullName: 'Sample Applicant',
                phoneNumber: '01712345678',
                email: 'sample@example.com',
                dateOfBirth: new Date('1995-01-01'),
                gender: 'Male',
                fatherName: 'Sample Father',
                motherName: 'Sample Mother',
                village: 'Sample Village',
                postOffice: 'Sample Post Office',
                upazila: 'Sample Upazila',
                district: 'Sample District',
                occupation: 'Student',
                educationalBackground: 'HSC',
                reasonForJoining: 'Love reading books',
                photo: 'sample-photo.jpg',
                status: 'Pending'
            });
            
            await sampleApp.save();
            console.log('✅ Sample application created');
        }

        if (memberCount === 0) {
            console.log('📝 Creating sample member...');
            
            const sampleMember = new Member({
                fullName: 'Sample Member',
                phone: '01787654321',
                email: 'member@example.com',
                memberId: 'JAL-0001',
                status: 'Active',
                applicationStatus: 'Approved',
                join_date: new Date(),
                gender: 'female',
                address: 'Sample Address',
                district: 'Sample District'
            });
            
            await sampleMember.save();
            console.log('✅ Sample member created');
        }

        console.log('\n🎉 Admin Dashboard Fix Complete!');
        console.log('\n📋 Next Steps:');
        console.log('1. Restart the server: npm start');
        console.log('2. Login to admin: http://localhost:3002/admin/index.html');
        console.log('3. Check manage members page');
        
    } catch (error) {
        console.error('❌ Error fixing admin dashboard:', error.message);
    } finally {
        mongoose.connection.close();
    }
}

fixAdminDashboard();