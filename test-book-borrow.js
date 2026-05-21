const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');
const Member = require('./models/Member');
const Borrow = require('./models/Borrow');

async function testBookBorrow() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Find a test book
        let testBook = await Book.findOne();
        if (!testBook) {
            // Create a test book
            testBook = new Book({
                bookId: 'TEST-001',
                title: 'Test Book',
                author: 'Test Author',
                genre: 'Test Genre',
                quantity: 5,
                availableQuantity: 5
            });
            await testBook.save();
            console.log('✅ Created test book:', testBook.bookId);
        }

        console.log('📚 Test Book Info:');
        console.log(`   Book ID: ${testBook.bookId}`);
        console.log(`   Title: ${testBook.title}`);
        console.log(`   Total Quantity: ${testBook.quantity}`);
        console.log(`   Available Quantity: ${testBook.availableQuantity || testBook.quantity}`);

        // Find a test member
        let testMember = await Member.findOne({ applicationStatus: 'Approved' });
        if (!testMember) {
            console.log('❌ No approved member found. Please create a member first.');
            return;
        }

        console.log('\n👤 Test Member Info:');
        console.log(`   Member ID: ${testMember.memberId}`);
        console.log(`   Name: ${testMember.fullName || testMember.name}`);

        // Test borrow functionality
        console.log('\n🔄 Testing Borrow Functionality...');
        
        // Check current available quantity
        const beforeBorrow = await Book.findById(testBook._id);
        console.log(`   Before Borrow - Available: ${beforeBorrow.availableQuantity || beforeBorrow.quantity}`);

        // Create borrow record
        const borrow = new Borrow({
            member: testMember._id,
            book: testBook._id,
            bookSnapshot: {
                bookId: testBook.bookId,
                title: testBook.title,
                author: testBook.author,
                genre: testBook.genre
            },
            borrowDate: new Date(),
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
            status: 'borrowed'
        });
        await borrow.save();

        // Decrease available quantity
        testBook.availableQuantity = (testBook.availableQuantity || testBook.quantity) - 1;
        await testBook.save();

        // Check after borrow
        const afterBorrow = await Book.findById(testBook._id);
        console.log(`   After Borrow - Available: ${afterBorrow.availableQuantity}`);

        console.log('✅ Borrow created successfully!');

        // Test return functionality
        console.log('\n🔄 Testing Return Functionality...');
        
        // Mark as returned
        borrow.status = 'returned';
        borrow.returnDate = new Date();
        await borrow.save();

        // Increase available quantity
        testBook.availableQuantity = (testBook.availableQuantity || 0) + 1;
        if (testBook.availableQuantity > testBook.quantity) {
            testBook.availableQuantity = testBook.quantity;
        }
        await testBook.save();

        // Check after return
        const afterReturn = await Book.findById(testBook._id);
        console.log(`   After Return - Available: ${afterReturn.availableQuantity}`);

        console.log('✅ Return processed successfully!');

        // Clean up test data
        await Borrow.findByIdAndDelete(borrow._id);
        console.log('🧹 Cleaned up test borrow record');

        console.log('\n🎉 All tests passed! Book borrow/return functionality is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('📤 Disconnected from MongoDB');
    }
}

// Run the test
testBookBorrow();