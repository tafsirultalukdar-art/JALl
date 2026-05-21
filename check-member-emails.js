// Quick debug script to check member emails
const mongoose = require('mongoose');
const MemberApplication = require('./models/MemberApplication');
require('dotenv').config();

async function checkMemberEmails() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to database');
        
        // Check recent applications
        const applications = await MemberApplication.find({})
            .sort({ createdAt: -1 })
            .limit(5)
            .select('fullName phoneNumber email status createdAt');
        
        console.log('\n📋 Recent Applications:');
        applications.forEach((app, index) => {
            console.log(`${index + 1}. Name: ${app.fullName}`);
            console.log(`   Phone: ${app.phoneNumber}`);
            console.log(`   Email: ${app.email || 'NO EMAIL'}`);
            console.log(`   Status: ${app.status}`);
            console.log(`   Date: ${app.createdAt}`);
            console.log('---');
        });
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkMemberEmails();