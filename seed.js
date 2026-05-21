const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // আমরা bcryptjs ব্যবহার করব
const dotenv = require('dotenv');
const Admin = require('./models/Admin');
const Member = require('./models/Member');

dotenv.config();

const seedAdmin = async () => {
    const dbURI = process.env.MONGODB_URI;
    const adminPhone = process.env.ADMIN_PHONE;
    const rawPassword = process.env.ADMIN_PASSWORD;

    if (!dbURI || !adminPhone || !rawPassword) {
        console.error("❌ Error: ENV variables missing.");
        return;
    }
    
    let connection;
    try {
        connection = await mongoose.connect(dbURI);
        console.log("✅ DB Connected.");

        // পুরনো অ্যাডমিনকে খুঁজে ডিলিট করা হচ্ছে
        const deletedAdmin = await Admin.findOneAndDelete({ username: adminPhone });
        if (deletedAdmin) {
            console.log(`ℹ️ Existing admin '${adminPhone}' deleted.`);
        }

        console.log("⏳ Creating new admin...");
        
        // এখানে আর ম্যানুয়ালি হ্যাশ করার প্রয়োজন নেই, কারণ মডেলের pre-save hook এটি করবে
        const newAdmin = new Admin({
            name: 'Main Admin',
            username: adminPhone,
            password: rawPassword, // সরাসরি কাঁচা পাসওয়ার্ড দেওয়া হচ্ছে
            role: 'Super Admin',
            permissions: ['manage_books', 'manage_members', 'manage_complains', 'site_settings', 'manage_admins']
        });

        await newAdmin.save();
        console.log("✅ Super Admin created successfully!");
        
        // Create test member
        console.log("⏳ Creating test member...");
        
        // Delete existing test member if exists
        const existingMember = await Member.findOneAndDelete({ phone: '01712345678' });
        if (existingMember) {
            console.log(`ℹ️ Existing test member deleted.`);
        }
        
        const testMember = new Member({
            fullName: 'Test Member',
            phone: '01712345678',
            email: 'testmember@example.com',
            dateOfBirth: new Date('1995-01-01'),
            gender: 'male',
            address: 'Test Address, Assim, Fulbaria, Mymensingh',
            district: 'Mymensingh',
            educationLevel: 'Bachelor',
            institution: 'Test University',
            subject: 'Computer Science',
            passingYear: 2020,
            occupation: 'Student',
            workplace: 'Test University',
            readingInterests: ['Fiction', 'Technology', 'Science'],
            whyJoin: 'I love reading books and want to access the library resources.',
            emergencyContact: {
                name: 'Emergency Contact',
                phone: '01812345678',
                relation: 'Father'
            },
            // Member credentials
            memberId: 'JAL2024TEST',
            applicationStatus: 'Approved',
            status: 'Active',
            approvedAt: new Date(),
            join_date: new Date()
        });
        
        await testMember.save();
        console.log("✅ Test Member created successfully!");
        console.log("📋 Test Member Credentials:");
        console.log("   Member ID: JAL2024TEST");
        console.log("   Phone: 01712345678");
        console.log("   Name: Test Member");

    } catch (error) {
        console.error("❌ Error during seeding:", error);
    } finally {
        // Keep DB connection alive - don't disconnect
        console.log("✅ Database seeding completed. DB connection kept alive.");
        console.log("\n📋 Admin Login Credentials:");
        console.log(`   Username: ${adminPhone}`);
        console.log(`   Password: ${rawPassword}`);
    }
};

seedAdmin();