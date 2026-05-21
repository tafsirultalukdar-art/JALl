const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Member = require('./models/Member');

dotenv.config();

async function testDirectCreate() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database connected');

        const testMember = new Member({
            fullName: 'Test Member',
            phone: '01712345678',
            password: 'test123',
            email: 'test@example.com',
            gender: 'male',
            dateOfBirth: new Date('1995-01-01'),
            address: 'Test Address, Mymensingh',
            district: 'Mymensingh',
            occupation: 'Student',
            educationLevel: 'Bachelor',
            whyJoin: 'Created by admin for testing',
            applicationStatus: 'Approved',
            status: 'Active',
            memberId: 'JAL-0001',
            join_date: new Date()
        });

        await testMember.save();
        console.log('Test member created successfully:', testMember.memberId);
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

testDirectCreate();