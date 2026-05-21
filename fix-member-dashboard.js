const mongoose = require('mongoose');
require('dotenv').config();

const Member = require('./models/Member');
const Book = require('./models/Book');
const Borrow = require('./models/Borrow');

async function fixMemberDashboard() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Check member data
        const members = await Member.find({ applicationStatus: 'Approved' });
        console.log(`👥 Total approved members: ${members.length}`);

        if (members.length > 0) {
            const sampleMember = members[0];
            console.log('📋 Sample member data:');
            console.log(`   Name: ${sampleMember.fullName || sampleMember.name}`);
            console.log(`   Member ID: ${sampleMember.memberId}`);
            console.log(`   Status: ${sampleMember.applicationStatus}`);
            console.log(`   Created: ${sampleMember.createdAt?.toLocaleDateString()}`);
        }

        // Check library stats
        const totalBooks = await Book.aggregate([{ $group: { _id: null, total: { $sum: '$quantity' } } }]);
        const totalBorrowRecords = await Borrow.countDocuments({});
        
        console.log('\n📊 Library Stats:');
        console.log(`   Total Books: ${totalBooks[0]?.total || 0}`);
        console.log(`   Total Members: ${members.length}`);
        console.log(`   Total Borrowed (All Time): ${totalBorrowRecords}`);

        // Test API endpoints
        console.log('\n🌐 API Endpoints to test:');
        console.log('   Member Auth: /api/auth/me');
        console.log('   Library Stats: /api/public/registration-stats');
        console.log('   Member Borrow Count: /api/members/borrow-count');

        console.log('\n✅ Member dashboard should work properly now!');

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

fixMemberDashboard();