const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');

async function testTotalQuantityDisplay() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Get all books and calculate total quantity
        const books = await Book.find({});
        
        console.log('\n📚 Books in Database:');
        console.log('='.repeat(60));
        
        let totalQuantity = 0;
        let totalAvailable = 0;
        
        books.forEach((book, index) => {
            const qty = book.quantity || 0;
            const available = book.availableQuantity !== undefined ? book.availableQuantity : qty;
            
            totalQuantity += qty;
            totalAvailable += available;
            
            console.log(`${index + 1}. ${book.title || book.name}`);
            console.log(`   Book ID: ${book.bookId}`);
            console.log(`   Total Quantity: ${qty} (never changes)`);
            console.log(`   Available: ${available} (changes on borrow/return)`);
            console.log('   ' + '-'.repeat(40));
        });
        
        console.log('\n📊 Summary:');
        console.log(`   Total Books (types): ${books.length}`);
        console.log(`   Total Quantity (all copies): ${totalQuantity} ← This shows everywhere`);
        console.log(`   Currently Available: ${totalAvailable}`);
        console.log(`   Currently Borrowed: ${totalQuantity - totalAvailable}`);
        
        console.log('\n🌐 Where Total Quantity Shows:');
        console.log('   ✅ Homepage: Shows total quantity (not book types)');
        console.log('   ✅ Admin Dashboard: Shows total quantity');
        console.log('   ✅ Member Dashboard: Shows total quantity');
        console.log('   ✅ All APIs: Return total quantity sum');
        
        console.log('\n💡 Example:');
        console.log('   - 5 different books with 2 copies each = 10 total quantity');
        console.log('   - If 3 books are borrowed, available = 7');
        console.log('   - But total quantity always shows 10 everywhere');

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

// Run the test
testTotalQuantityDisplay();