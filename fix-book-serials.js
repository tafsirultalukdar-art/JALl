const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');

async function fixBookSerials() {
    try {
        console.log('🔧 Connecting to database...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to database');

        console.log('📚 Fetching all books...');
        const books = await Book.find({}).sort({ createdAt: 1 });
        console.log(`📊 Found ${books.length} books`);

        console.log('🔄 Updating serial numbers...');
        for (let i = 0; i < books.length; i++) {
            const book = books[i];
            const newSerial = i + 1;
            
            // Only update if serial is missing or different
            if (!book.serial || book.serial !== newSerial) {
                await Book.findByIdAndUpdate(book._id, { 
                    serial: newSerial 
                }, { 
                    new: true, 
                    runValidators: false // Skip validation to avoid pre-save hooks
                });
                console.log(`✅ Updated book "${book.name || book.title}" - Serial: ${newSerial}, BookID: ${book.bookId}`);
            } else {
                console.log(`⏭️  Skipped book "${book.name || book.title}" - Serial already correct: ${book.serial}`);
            }
        }

        console.log('🎉 All book serials updated successfully!');
        
        // Show final status
        const updatedBooks = await Book.find({}).sort({ serial: 1 });
        console.log('\n📋 Final Book List:');
        console.log('Serial | Book ID | Name');
        console.log('-------|---------|-----');
        updatedBooks.forEach(book => {
            console.log(`${book.serial || 'N/A'} | ${book.bookId || 'N/A'} | ${book.name || book.title || 'N/A'}`);
        });

    } catch (error) {
        console.error('❌ Error fixing book serials:', error);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from database');
        process.exit(0);
    }
}

// Run the fix
fixBookSerials();