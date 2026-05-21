const mongoose = require('mongoose');
require('dotenv').config();

// Models
const Book = require('./models/Book');
const Member = require('./models/Member');
const Admin = require('./models/Admin');
const MemberApplication = require('./models/MemberApplication');

async function fixDashboardData() {
    try {
        console.log('🔄 Connecting to database...');
        await mongoose.connect(process.env.MONGODB_URI, {
            family: 4,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000
        });
        console.log('✅ Database connected!');

        // Check and create sample data if needed
        console.log('\n📊 Checking dashboard data...');

        // Check books
        const bookCount = await Book.countDocuments();
        console.log(`📚 Books in database: ${bookCount}`);
        
        if (bookCount === 0) {
            console.log('📝 Creating sample books...');
            const sampleBooks = [
                {
                    bookId: 'BK-001',
                    title: 'আল কুরআন',
                    author: 'আল্লাহ তায়ালা',
                    genre: 'ধর্মীয়',
                    quantity: 10,
                    availableQuantity: 10
                },
                {
                    bookId: 'BK-002', 
                    title: 'সহীহ বুখারী',
                    author: 'ইমাম বুখারী',
                    genre: 'হাদিস',
                    quantity: 5,
                    availableQuantity: 5
                },
                {
                    bookId: 'BK-003',
                    title: 'বাংলা সাহিত্যের ইতিহাস',
                    author: 'ড. মুহাম্মদ শহীদুল্লাহ',
                    genre: 'সাহিত্য',
                    quantity: 8,
                    availableQuantity: 8
                }
            ];
            
            await Book.insertMany(sampleBooks);
            console.log('✅ Sample books created!');
        }

        // Check members
        const memberCount = await Member.countDocuments();
        console.log(`👥 Members in database: ${memberCount}`);

        // Check admin
        const adminCount = await Admin.countDocuments();
        console.log(`👨‍💼 Admins in database: ${adminCount}`);

        if (adminCount === 0) {
            console.log('👨‍💼 Creating default admin...');
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
            
            const admin = new Admin({
                name: 'Super Admin',
                phone: process.env.ADMIN_PHONE,
                password: hashedPassword,
                role: 'Super Admin',
                nickname: 'Admin',
                permissions: ['all']
            });
            
            await admin.save();
            console.log('✅ Default admin created!');
        }

        // Test dashboard stats API simulation
        console.log('\n📈 Testing dashboard stats calculation...');
        
        const totalBooks = await Book.countDocuments({});
        const totalQuantityResult = await Book.aggregate([
            { $group: { _id: null, totalQuantity: { $sum: '$quantity' } } }
        ]);
        const bookQuantitySum = totalQuantityResult.length > 0 ? totalQuantityResult[0].totalQuantity : 0;
        const totalMembers = await Member.countDocuments({ applicationStatus: 'Approved' });
        const pendingApplications = await Member.countDocuments({ applicationStatus: 'Pending' });

        console.log('📊 Dashboard Stats:');
        console.log(`   📚 Total Books: ${totalBooks}`);
        console.log(`   📖 Total Quantity: ${bookQuantitySum}`);
        console.log(`   👥 Total Members: ${totalMembers}`);
        console.log(`   ⏳ Pending Applications: ${pendingApplications}`);

        console.log('\n✅ Dashboard data check completed!');
        console.log('\n💡 Now try accessing admin dashboard at: http://localhost:3002/admin/dashboard.html');
        console.log('🔑 Login credentials:');
        console.log(`   Phone: ${process.env.ADMIN_PHONE}`);
        console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        process.exit(0);
    }
}

fixDashboardData();