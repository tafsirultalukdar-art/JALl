const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Member = require('./models/Member');
const MemberApplication = require('./models/MemberApplication');

dotenv.config();

async function debugMembers() {
    try {
        console.log('🔄 Connecting to database...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Database connected successfully!');

        // Check Member collection
        console.log('\n📊 Checking Member collection:');
        const memberCount = await Member.countDocuments();
        console.log(`Total members: ${memberCount}`);
        
        if (memberCount > 0) {
            const members = await Member.find().limit(5).select('fullName name phone memberId status applicationStatus');
            console.log('Sample members:');
            members.forEach((member, index) => {
                console.log(`${index + 1}. ${member.fullName || member.name} - ${member.phone} - ${member.memberId || 'No ID'} - ${member.status}`);
            });
        }

        // Check MemberApplication collection
        console.log('\n📋 Checking MemberApplication collection:');
        const applicationCount = await MemberApplication.countDocuments();
        console.log(`Total applications: ${applicationCount}`);
        
        if (applicationCount > 0) {
            const applications = await MemberApplication.find().limit(5).select('fullName phoneNumber status');
            console.log('Sample applications:');
            applications.forEach((app, index) => {
                console.log(`${index + 1}. ${app.fullName} - ${app.phoneNumber} - ${app.status}`);
            });
        }

        // Check pending applications specifically
        const pendingCount = await MemberApplication.countDocuments({ status: 'Pending' });
        console.log(`\n⏳ Pending applications: ${pendingCount}`);

        // Check active members
        const activeCount = await Member.countDocuments({ status: 'Active' });
        console.log(`✅ Active members: ${activeCount}`);

        console.log('\n🎯 Debug complete!');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        process.exit(0);
    }
}

debugMembers();