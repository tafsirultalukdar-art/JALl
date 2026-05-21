const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Member = require('./models/Member');
const MemberApplication = require('./models/MemberApplication');

dotenv.config();

async function fixMemberManagement() {
    try {
        console.log('🔄 Connecting to database...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Database connected successfully!');

        console.log('\n🔧 Starting Member Management Fix...');

        // 1. Check if we have any data
        const memberCount = await Member.countDocuments();
        const applicationCount = await MemberApplication.countDocuments();
        
        console.log(`📊 Current data: ${memberCount} members, ${applicationCount} applications`);

        // 2. If no data exists, create some sample data
        if (memberCount === 0 && applicationCount === 0) {
            console.log('📝 Creating sample data...');
            
            // Create sample applications
            const sampleApplications = [
                {
                    fullName: 'তাফসিরুল তালুকদার',
                    fatherName: 'আব্দুল করিম তালুকদার',
                    motherName: 'রাহিমা খাতুন',
                    dateOfBirth: new Date('1995-05-15'),
                    gender: 'male',
                    bloodGroup: 'B+',
                    phoneNumber: '01612345678',
                    email: 'tafsi@example.com',
                    village: 'আছিম',
                    postOffice: 'ফুলবাড়িয়া',
                    upazila: 'ফুলবাড়িয়া',
                    district: 'ময়মনসিংহ',
                    occupation: 'Student',
                    educationalBackground: 'HSC',
                    reasonForJoining: 'আমি বই পড়তে ভালোবাসি এবং জ্ঞান অর্জন করতে চাই।',
                    password: 'password123',
                    photo: 'default-avatar.png',
                    status: 'Pending'
                },
                {
                    fullName: 'জিল্লুর রহমান রিয়াদ',
                    fatherName: 'আব্দুর রহমান',
                    motherName: 'সালমা খাতুন',
                    dateOfBirth: new Date('1990-01-10'),
                    gender: 'male',
                    bloodGroup: 'O+',
                    phoneNumber: '01712345678',
                    email: 'zillur@example.com',
                    village: 'আছিম',
                    postOffice: 'ফুলবাড়িয়া',
                    upazila: 'ফুলবাড়িয়া',
                    district: 'ময়মনসিংহ',
                    occupation: 'Teacher',
                    educationalBackground: 'Masters',
                    reasonForJoining: 'গ্রন্থাগার প্রতিষ্ঠা ও উন্নয়নে কাজ করতে চাই।',
                    password: 'password123',
                    photo: 'default-avatar.png',
                    status: 'Pending'
                }
            ];

            for (const appData of sampleApplications) {
                const application = new MemberApplication(appData);
                await application.save();
                console.log(`✅ Created application for ${appData.fullName}`);
            }

            // Create sample approved members
            const sampleMembers = [
                {
                    fullName: 'আহমেদ হাসান',
                    phone: '01812345678',
                    email: 'ahmed@example.com',
                    dateOfBirth: new Date('1988-03-20'),
                    gender: 'male',
                    address: 'আছিম, ফুলবাড়িয়া, ময়মনসিংহ',
                    district: 'ময়মনসিংহ',
                    occupation: 'Business',
                    educationLevel: 'Bachelor',
                    whyJoin: 'বই পড়ার জন্য',
                    memberId: 'JAL-0001',
                    applicationStatus: 'Approved',
                    status: 'Active',
                    join_date: new Date(),
                    password: 'password123'
                },
                {
                    fullName: 'ফাতিমা খাতুন',
                    phone: '01912345678',
                    email: 'fatima@example.com',
                    dateOfBirth: new Date('1992-07-12'),
                    gender: 'female',
                    address: 'আছিম, ফুলবাড়িয়া, ময়মনসিংহ',
                    district: 'ময়মনসিংহ',
                    occupation: 'Housewife',
                    educationLevel: 'Higher Secondary',
                    whyJoin: 'জ্ঞান অর্জনের জন্য',
                    memberId: 'JAL-0002',
                    applicationStatus: 'Approved',
                    status: 'Active',
                    join_date: new Date(),
                    password: 'password123'
                }
            ];

            for (const memberData of sampleMembers) {
                const member = new Member(memberData);
                await member.save();
                console.log(`✅ Created member ${memberData.fullName} with ID ${memberData.memberId}`);
            }
        }

        // 3. Fix any members without proper fields
        console.log('\n🔧 Fixing member data...');
        
        const membersToFix = await Member.find({
            $or: [
                { name: { $exists: false } },
                { join_date: { $exists: false } }
            ]
        });

        for (const member of membersToFix) {
            if (!member.name && member.fullName) {
                member.name = member.fullName;
            }
            if (!member.join_date && member.approvedAt) {
                member.join_date = member.approvedAt;
            } else if (!member.join_date) {
                member.join_date = member.createdAt || new Date();
            }
            await member.save();
            console.log(`🔧 Fixed member: ${member.fullName || member.name}`);
        }

        // 4. Final verification
        console.log('\n📊 Final verification:');
        const finalMemberCount = await Member.countDocuments();
        const finalApplicationCount = await MemberApplication.countDocuments();
        const pendingCount = await MemberApplication.countDocuments({ status: 'Pending' });
        const activeCount = await Member.countDocuments({ status: 'Active' });

        console.log(`✅ Total members: ${finalMemberCount}`);
        console.log(`✅ Total applications: ${finalApplicationCount}`);
        console.log(`⏳ Pending applications: ${pendingCount}`);
        console.log(`🟢 Active members: ${activeCount}`);

        console.log('\n🎉 Member Management Fix Complete!');
        console.log('📝 You can now test the admin panel at: http://localhost:3002/admin/manage-members.html');
        
    } catch (error) {
        console.error('❌ Error during fix:', error.message);
        console.error(error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        process.exit(0);
    }
}

fixMemberManagement();