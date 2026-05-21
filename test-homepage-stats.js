const mongoose = require('mongoose');
require('dotenv').config();

const Member = require('./models/Member');
const Book = require('./models/Book');
const Borrow = require('./models/Borrow');

async function testHomepageStats() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Test the same queries as public API
        const totalMembers = await Member.countDocuments({ applicationStatus: 'Approved' });
        const totalBooksAgg = await Book.aggregate([{ $group: { _id: null, total: { $sum: '$quantity' } } }]);
        const totalBooks = totalBooksAgg[0]?.total || 0;
        const totalBorrowed = await Borrow.countDocuments({ status: 'borrowed' });

        console.log('\n📊 Homepage Stats:');
        console.log('='.repeat(40));
        console.log(`📚 Total Books: ${totalBooks}`);
        console.log(`👥 Total Members: ${totalMembers}`);
        console.log(`📖 Total Borrowed: ${totalBorrowed}`);

        console.log('\n🔍 Detailed Check:');
        const allMembers = await Member.find({}, 'fullName applicationStatus');
        console.log(`   All Members: ${allMembers.length}`);
        console.log(`   Approved Members: ${allMembers.filter(m => m.applicationStatus === 'Approved').length}`);

        const allBorrows = await Borrow.find({}, 'status');
        console.log(`   All Borrows: ${allBorrows.length}`);
        console.log(`   Borrowed Status: ${allBorrows.filter(b => b.status === 'borrowed').length}`);
        console.log(`   Returned Status: ${allBorrows.filter(b => b.status === 'returned').length}`);

        console.log('\n🌐 API Response will be:');
        console.log(JSON.stringify({
            success: true,
            stats: {
                totalMembers,
                totalBooks,
                totalBorrowed
            }
        }, null, 2));

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

testHomepageStats();