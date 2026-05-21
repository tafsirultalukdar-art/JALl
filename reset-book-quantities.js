const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');

async function resetBookQuantities() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jagroto-library');
        console.log('Connected to MongoDB');

        // Get all books and show current quantities
        const books = await Book.find({});
        console.log('\nCurrent book quantities:');
        books.forEach(book => {
            console.log(`${book.bookId} - ${book.title}: ${book.quantity}`);
        });

        // Reset all books to their original quantities
        // You can manually set the correct quantities here
        const updates = [
            { bookId: 'B-003', correctQuantity: 4 },
            { bookId: 'B-004', correctQuantity: 2 },
            { bookId: 'B-005', correctQuantity: 3 },
            { bookId: 'B-007', correctQuantity: 2 },
            { bookId: 'B-55555', correctQuantity: 1 }
        ];

        console.log('\nResetting quantities to original values...');
        
        for (const update of updates) {
            const result = await Book.updateOne(
                { bookId: update.bookId },
                { 
                    quantity: update.correctQuantity,
                    availableQuantity: update.correctQuantity 
                }
            );
            if (result.modifiedCount > 0) {
                console.log(`✅ ${update.bookId}: Set to ${update.correctQuantity}`);
            } else {
                console.log(`❌ ${update.bookId}: Not found or already correct`);
            }
        }

        // Show final quantities
        const finalBooks = await Book.find({});
        console.log('\nFinal book quantities:');
        finalBooks.forEach(book => {
            console.log(`${book.bookId} - ${book.title}: ${book.quantity}`);
        });

        await mongoose.disconnect();
        console.log('\nQuantity reset completed successfully');
    } catch (error) {
        console.error('Reset failed:', error);
        process.exit(1);
    }
}

resetBookQuantities();