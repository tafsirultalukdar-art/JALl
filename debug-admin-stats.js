const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrow = require('./models/Borrow');

async function debugAdminStats() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Test exact same queries as admin API
        const totalBooks = await Book.countDocuments({});
        const totalQuantityResult = await Book.aggregate([
            { $group: { _id: null, totalQuantity: { $sum: '$quantity' } } }
        ]);
        const bookQuantitySum = totalQuantityResult.length > 0 ? totalQuantityResult[0].totalQuantity : 0;
        
        const totalMembers = await Member.countDocuments({ applicationStatus: 'Approved' });
        const totalBorrowed = await Borrow.countDocuments({ status: 'borrowed' });
        const totalBorrowRecords = await Borrow.countDocuments({});

        console.log('\n📊 Admin Dashboard Stats (Exact API Response):');
        console.log('='.repeat(50));
        console.log(`📚 Total Books: ${totalBooks}`);
        console.log(`📖 Total Quantity: ${bookQuantitySum}`);
        console.log(`👥 Total Members: ${totalMembers}`);
        console.log(`🔄 Currently Borrowed: ${totalBorrowed}`);
        console.log(`📋 Total Borrow Records (All Time): ${totalBorrowRecords}`);

        // Check if Borrow collection exists and has data
        console.log('\n🔍 Borrow Collection Debug:');
        const borrowCollectionExists = await mongoose.connection.db.listCollections({name: 'borrows'}).hasNext();
        console.log(`   Borrow collection exists: ${borrowCollectionExists}`);
        
        if (borrowCollectionExists) {
            const allBorrows = await Borrow.find({});
            console.log(`   Total documents in Borrow collection: ${allBorrows.length}`);
            
            if (allBorrows.length > 0) {
                console.log('   Sample borrow records:');
                allBorrows.slice(0, 3).forEach((borrow, i) => {
                    console.log(`   ${i+1}. Status: ${borrow.status}, Date: ${borrow.borrowDate?.toLocaleDateString()}`);
                });
            }
        }

        // API endpoint test
        console.log('\n🌐 API Endpoint: /api/admin-data/dashboard-stats');
        console.log('Expected Response:');
        console.log(JSON.stringify({
            totalBooks,
            totalQuantity: bookQuantitySum,
            totalMembers,
            totalBorrowed,
            totalBorrowRecords
        }, null, 2));

    } catch (error) {
        console.error('❌ Debug failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

debugAdminStats();