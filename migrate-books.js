const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');

async function migrateBooks() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jagroto-library');
        console.log('Connected to MongoDB');

        // Update all books that don't have availableQuantity set
        const result = await Book.updateMany(
            { availableQuantity: { $exists: false } },
            [{ $set: { availableQuantity: '$quantity' } }]
        );

        console.log(`Updated ${result.modifiedCount} books with availableQuantity`);

        // Also update books where availableQuantity is null or undefined
        const result2 = await Book.updateMany(
            { $or: [{ availableQuantity: null }, { availableQuantity: { $exists: false } }] },
            [{ $set: { availableQuantity: '$quantity' } }]
        );

        console.log(`Updated ${result2.modifiedCount} more books`);

        await mongoose.disconnect();
        console.log('Migration completed successfully');
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrateBooks();