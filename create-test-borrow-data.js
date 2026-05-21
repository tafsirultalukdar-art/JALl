const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrow = require('./models/Borrow');

async function createTestBorrowData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Check existing data
        const existingBorrows = await Borrow.countDocuments({});
        console.log(`📊 Existing borrow records: ${existingBorrows}`);

        if (existingBorrows === 0) {
            console.log('🔄 Creating test borrow data...');

            // Find a book and member
            const testBook = await Book.findOne();
            const testMember = await Member.findOne({ applicationStatus: 'Approved' });

            if (!testBook || !testMember) {
                console.log('❌ Need at least 1 book and 1 approved member');
                return;
            }

            // Create test borrow records
            const testBorrows = [
                {
                    member: testMember._id,
                    book: testBook._id,
                    bookSnapshot: {
                        bookId: testBook.bookId,
                        title: testBook.title || testBook.name,
                        author: testBook.author || testBook.writer,
                        genre: testBook.genre || testBook.catalog
                    },
                    borrowDate: new Date('2025-01-01'),
                    dueDate: new Date('2025-01-15'),
                    status: 'returned',
                    returnDate: new Date('2025-01-14')
                },
                {
                    member: testMember._id,
                    book: testBook._id,
                    bookSnapshot: {
                        bookId: testBook.bookId,
                        title: testBook.title || testBook.name,
                        author: testBook.author || testBook.writer,
                        genre: testBook.genre || testBook.catalog
                    },
                    borrowDate: new Date('2025-01-20'),
                    dueDate: new Date('2025-02-03'),
                    status: 'borrowed'
                },
                {
                    member: testMember._id,
                    book: testBook._id,
                    bookSnapshot: {
                        bookId: testBook.bookId,
                        title: testBook.title || testBook.name,
                        author: testBook.author || testBook.writer,
                        genre: testBook.genre || testBook.catalog
                    },
                    borrowDate: new Date('2025-01-25'),
                    dueDate: new Date('2025-02-08'),
                    status: 'borrowed'
                }
            ];

            await Borrow.insertMany(testBorrows);
            console.log('✅ Created 3 test borrow records');
        }

        // Check final counts
        const totalBorrowRecords = await Borrow.countDocuments({});
        const currentlyBorrowed = await Borrow.countDocuments({ status: 'borrowed' });
        const returnedBooks = await Borrow.countDocuments({ status: 'returned' });

        console.log('\n📊 Final Borrow Statistics:');
        console.log(`📋 Total Borrow Records (All Time): ${totalBorrowRecords}`);
        console.log(`📚 Currently Borrowed: ${currentlyBorrowed}`);
        console.log(`✅ Returned Books: ${returnedBooks}`);

        console.log('\n🎯 Admin Dashboard should now show:');
        console.log(`   Total Borrowed (All Time): ${totalBorrowRecords}`);

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

createTestBorrowData();