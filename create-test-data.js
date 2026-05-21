const mongoose = require('mongoose');
const MemberApplication = require('./models/MemberApplication');
const Member = require('./models/Member');
require('dotenv').config();

async function createTestData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Create test application
        const testApp = new MemberApplication({
            fullName: 'John Doe',
            phoneNumber: '01712345678',
            email: 'john@test.com',
            dateOfBirth: new Date('1995-01-01'),
            gender: 'Male',
            fatherName: 'Father Name',
            motherName: 'Mother Name',
            village: 'Test Village',
            postOffice: 'Test Post',
            upazila: 'Test Upazila',
            district: 'Mymensingh',
            occupation: 'Student',
            educationalBackground: 'HSC',
            reasonForJoining: 'I love reading books',
            password: 'test123',
            photo: 'test-photo.jpg',
            status: 'Pending'
        });

        await testApp.save();
        console.log('✅ Test application created');

        // Create test member
        const testMember = new Member({
            fullName: 'Jane Smith',
            phone: '01812345678',
            email: 'jane@test.com',
            dateOfBirth: new Date('1990-05-15'),
            gender: 'female',
            address: 'Test Address, Assim, Fulbaria',
            district: 'Mymensingh',
            educationLevel: 'Bachelor',
            occupation: 'Teacher',
            whyJoin: 'Created for testing',
            memberId: 'JAL-0001',
            applicationStatus: 'Approved',
            status: 'Active',
            join_date: new Date()
        });

        await testMember.save();
        console.log('✅ Test member created');

        console.log('Test data created successfully!');
        
    } catch (error) {
        console.error('Error creating test data:', error);
    } finally {
        mongoose.connection.close();
    }
}

createTestData();