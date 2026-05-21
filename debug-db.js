const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const MemberApplication = require('./models/MemberApplication');
const Admin = require('./models/Admin');

dotenv.config();

async function checkDB() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected!');

        const appCount = await MemberApplication.countDocuments();
        console.log(`Total Member Applications: ${appCount}`);

        const pendingCount = await MemberApplication.countDocuments({ status: 'Pending' });
        console.log(`Pending Applications: ${pendingCount}`);

        const apps = await MemberApplication.find({});
        console.log('Applications:', JSON.stringify(apps, null, 2));

        const adminCount = await Admin.countDocuments();
        console.log(`Total Admins: ${adminCount}`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

checkDB();