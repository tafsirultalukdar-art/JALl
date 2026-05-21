const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');
const Borrow = require('./models/Borrow');

async function fixBookQuantities() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Get all books
        const books = await Book.find({});
        console.log(`📚 Found ${books.length} books to process`);

        let updatedCount = 0;

        for (const book of books) {
            // If availableQuantity is not set, set it to quantity
            if (book.availableQuantity === undefined || book.availableQuantity === null) {
                // Calculate how many are currently borrowed
                const borrowedCount = await Borrow.countDocuments({
                    book: book._id,
                    status: { $in: ['borrowed', 'overdue'] }
                });

                // Set available quantity
                book.availableQuantity = Math.max(0, book.quantity - borrowedCount);
                await book.save();
                
                console.log(`📖 Updated ${book.bookId}: Total=${book.quantity}, Borrowed=${borrowedCount}, Available=${book.availableQuantity}`);
                updatedCount++;
            } else {
                console.log(`✅ ${book.bookId} already has availableQuantity: ${book.availableQuantity}`);
            }
        }

        console.log(`\n🎉 Successfully updated ${updatedCount} books`);
        console.log('✅ All book quantities are now properly set!');

    } catch (error) {
        console.error('❌ Error fixing book quantities:', error);
    } finally {
        await mongoose.disconnect();
        console.log('📤 Disconnected from MongoDB');
    }
}

// Run the fix
fixBookQuantities();