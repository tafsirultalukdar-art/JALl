const mongoose = require('mongoose');
require('dotenv').config();

const Borrow = require('./models/Borrow');

async function testBorrowedCount() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Count borrowed books by status
        const currentlyBorrowed = await Borrow.countDocuments({ status: 'borrowed' });
        const returnedCount = await Borrow.countDocuments({ status: 'returned' });
        const overdueCount = await Borrow.countDocuments({ status: 'overdue' });
        const totalBorrowRecords = await Borrow.countDocuments({});

        console.log('\n📊 Borrow Statistics:');
        console.log('='.repeat(40));
        console.log(`📚 Currently Borrowed: ${currentlyBorrowed}`);
        console.log(`✅ Returned Books: ${returnedCount}`);
        console.log(`⚠️ Overdue Books: ${overdueCount}`);
        console.log(`📋 Total Borrow Records (All Time): ${totalBorrowRecords}`);
        console.log(`\n🎯 Admin Dashboard will show: ${totalBorrowRecords} (All Time Total)`);

        // Get detailed borrow info
        const activeBorrows = await Borrow.find({ status: 'borrowed' })
            .populate('member', 'fullName memberId')
            .populate('book', 'title bookId');

        console.log('\n📖 Currently Borrowed Books:');
        console.log('='.repeat(50));
        
        if (activeBorrows.length === 0) {
            console.log('   No books currently borrowed');
        } else {
            activeBorrows.forEach((borrow, index) => {
                console.log(`${index + 1}. ${borrow.book?.title || 'Unknown Book'}`);
                console.log(`   Member: ${borrow.member?.fullName || 'Unknown'} (${borrow.member?.memberId || 'N/A'})`);
                console.log(`   Borrowed: ${borrow.borrowDate?.toLocaleDateString() || 'N/A'}`);
                console.log(`   Due: ${borrow.dueDate?.toLocaleDateString() || 'N/A'}`);
                console.log('   ' + '-'.repeat(30));
            });
        }

        console.log('\n🌐 API Endpoints:');
        console.log('   Homepage: /api/public/registration-stats');
        console.log('   Admin Dashboard: /api/admin-data/dashboard-stats');
        console.log('   Borrowed Books: /api/admin-data/borrows');

        console.log(`\n✅ Real total borrow count (all time): ${totalBorrowRecords} will show on admin dashboard`);

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

// Run the test
testBorrowedCount();