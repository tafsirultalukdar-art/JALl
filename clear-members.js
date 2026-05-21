const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Member = require('./models/Member');
const MemberApplication = require('./models/MemberApplication');

dotenv.config();

async function clearAllMembers() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Database connected');

        // Delete all members
        const memberResult = await Member.deleteMany({});
        console.log(`Deleted ${memberResult.deletedCount} members`);

        // Delete all member applications
        const appResult = await MemberApplication.deleteMany({});
        console.log(`Deleted ${appResult.deletedCount} member applications`);

        console.log('All member data cleared successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

clearAllMembers();