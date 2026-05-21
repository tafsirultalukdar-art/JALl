#!/usr/bin/env node

/**
 * Complete Site Fix Script
 * জাগ্রত আছিম গ্রন্থাগার - সব সমস্যা সমাধান
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');
const Member = require('./models/Member');
const MemberApplication = require('./models/MemberApplication');
const Book = require('./models/Book');

async function fixEverything() {
    try {
        console.log('🚀 জাগ্রত আছিম গ্রন্থাগার - Complete Fix Starting...');
        
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Database Connected');

        // 1. Fix Admin
        console.log('\n1️⃣ Fixing Admin Account...');
        let admin = await Admin.findOne({ username: '01341860370' });
        if (!admin) {
            admin = new Admin({
                name: 'Library Admin',
                username: '01341860370',
                password: 'jagroto1468',
                phone: '01341860370',
                role: 'Super Admin',
                isActive: true
            });
            await admin.save();
            console.log('✅ Admin created');
        } else {
            admin.password = 'jagroto1468';
            admin.isActive = true;
            await admin.save();
            console.log('✅ Admin updated');
        }

        // 2. Create Sample Data
        console.log('\n2️⃣ Creating Sample Data...');
        
        // Sample Books
        const bookCount = await Book.countDocuments();
        if (bookCount === 0) {
            const sampleBooks = [
                { title: 'Programming Fundamentals', author: 'John Doe', genre: 'Technology', quantity: 5 },
                { title: 'Web Development', author: 'Jane Smith', genre: 'Technology', quantity: 3 },
                { title: 'Database Design', author: 'Mike Johnson', genre: 'Technology', quantity: 4 }
            ];
            
            for (const bookData of sampleBooks) {
                const book = new Book(bookData);
                await book.save();
            }
            console.log('✅ Sample books created');
        }

        // Sample Applications
        const appCount = await MemberApplication.countDocuments();
        if (appCount === 0) {
            const sampleApp = new MemberApplication({
                fullName: 'রহিম উদ্দিন',
                phoneNumber: '01712345678',
                email: 'rahim@example.com',
                dateOfBirth: new Date('1995-01-01'),
                gender: 'Male',
                fatherName: 'করিম উদ্দিন',
                motherName: 'রহিমা খাতুন',
                village: 'আছিম',
                postOffice: 'ফুলবাড়িয়া',
                upazila: 'ফুলবাড়িয়া',
                district: 'ময়মনসিংহ',
                occupation: 'Student',
                educationalBackground: 'HSC',
                reasonForJoining: 'বই পড়তে ভালোবাসি',
                photo: 'sample-photo.jpg',
                status: 'Pending'
            });
            await sampleApp.save();
            console.log('✅ Sample application created');
        }

        // Sample Members
        const memberCount = await Member.countDocuments();
        if (memberCount === 0) {
            const sampleMember = new Member({
                fullName: 'করিম আহমেদ',
                phone: '01787654321',
                email: 'karim@example.com',
                memberId: 'JAL-0001',
                status: 'Active',
                applicationStatus: 'Approved',
                join_date: new Date(),
                gender: 'male',
                address: 'আছিম, ফুলবাড়িয়া',
                district: 'ময়মনসিংহ',
                occupation: 'Teacher'
            });
            await sampleMember.save();
            console.log('✅ Sample member created');
        }

        console.log('\n🎉 All Fixes Complete!');
        console.log('\n📋 Summary:');
        console.log(`   - Admin Account: Ready`);
        console.log(`   - Books: ${await Book.countDocuments()}`);
        console.log(`   - Applications: ${await MemberApplication.countDocuments()}`);
        console.log(`   - Members: ${await Member.countDocuments()}`);
        
        console.log('\n🚀 Ready to Use:');
        console.log('   1. Start server: npm start');
        console.log('   2. Admin Login: http://localhost:3002/admin/index.html');
        console.log('   3. Username: 01341860370');
        console.log('   4. Password: jagroto1468');

    } catch (error) {
        console.error('❌ Fix Error:', error.message);
    } finally {
        mongoose.connection.close();
    }
}

fixEverything();