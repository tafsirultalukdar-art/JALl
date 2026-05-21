const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');
const Member = require('./models/Member');

dotenv.config();

const createSampleData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ DB Connected.');

        // Create sample books
        const sampleBooks = [
            { title: 'Programming Fundamentals', author: 'John Smith', genre: 'Technology', quantity: 5, price: 500 },
            { title: 'Web Development Guide', author: 'Jane Doe', genre: 'Technology', quantity: 3, price: 600 },
            { title: 'Database Design', author: 'Mike Johnson', genre: 'Technology', quantity: 4, price: 700 },
            { title: 'Bangla Literature', author: 'Rabindranath Tagore', genre: 'Literature', quantity: 8, price: 300 },
            { title: 'History of Bangladesh', author: 'Dr. Rahman', genre: 'History', quantity: 6, price: 400 }
        ];

        for (const bookData of sampleBooks) {
            const existingBook = await Book.findOne({ title: bookData.title });
            if (!existingBook) {
                const book = new Book(bookData);
                await book.save();
                console.log(`✅ Created book: ${bookData.title}`);
            }
        }

        // Create sample members
        const sampleMembers = [
            {
                fullName: 'আহমেদ হাসান',
                phone: '01712345679',
                email: 'ahmed@example.com',
                dateOfBirth: new Date('1995-01-15'),
                gender: 'male',
                address: 'Assim, Fulbaria, Mymensingh',
                district: 'Mymensingh',
                educationLevel: 'Bachelor',
                institution: 'Mymensingh University',
                subject: 'Computer Science',
                occupation: 'Student',
                readingInterests: ['Technology', 'Science'],
                whyJoin: 'I want to read more books',
                applicationStatus: 'Approved',
                status: 'Active',
                memberId: 'JAL-0002'
            },
            {
                fullName: 'ফাতেমা খাতুন',
                phone: '01812345679',
                email: 'fatema@example.com',
                dateOfBirth: new Date('1998-03-20'),
                gender: 'female',
                address: 'Fulbaria, Mymensingh',
                district: 'Mymensingh',
                educationLevel: 'Higher Secondary',
                institution: 'Fulbaria College',
                occupation: 'Student',
                readingInterests: ['Literature', 'History'],
                whyJoin: 'Love reading Bengali literature',
                applicationStatus: 'Approved',
                status: 'Active',
                memberId: 'JAL-0003'
            },
            {
                fullName: 'রহিম উদ্দিন',
                phone: '01912345679',
                dateOfBirth: new Date('1990-07-10'),
                gender: 'male',
                address: 'Assim Bazar, Fulbaria',
                district: 'Mymensingh',
                educationLevel: 'Master',
                occupation: 'Teacher',
                readingInterests: ['Education', 'Religion'],
                whyJoin: 'Want to improve knowledge',
                applicationStatus: 'Pending'
            }
        ];

        for (const memberData of sampleMembers) {
            const existingMember = await Member.findOne({ phone: memberData.phone });
            if (!existingMember) {
                const member = new Member(memberData);
                await member.save();
                console.log(`✅ Created member: ${memberData.fullName}`);
            }
        }

        console.log('✅ Sample data created successfully!');
        console.log('📊 Dashboard should now show:');
        console.log(`   - Books: ${await Book.countDocuments()}`);
        console.log(`   - Total Quantity: ${(await Book.aggregate([{ $group: { _id: null, total: { $sum: '$quantity' } } }]))[0]?.total || 0}`);
        console.log(`   - Members: ${await Member.countDocuments({ applicationStatus: 'Approved' })}`);
        console.log(`   - Pending Applications: ${await Member.countDocuments({ applicationStatus: 'Pending' })}`);

    } catch (error) {
        console.error('❌ Error creating sample data:', error);
    }
};

createSampleData();