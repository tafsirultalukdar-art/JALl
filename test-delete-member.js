const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Member = require('./models/Member');

dotenv.config();

async function deleteMember() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to database');
        
        // Find a member to delete (রহিম উদ্দিন)
        const member = await Member.findOne({ fullName: 'রহিম উদ্দিন' });
        
        if (member) {
            console.log('Found member:', member.fullName, member._id);
            
            // Soft delete
            member.status = 'Deleted';
            member.applicationStatus = 'Deleted';
            member.deletedAt = new Date();
            
            await member.save();
            console.log('✅ Member deleted successfully');
        } else {
            console.log('❌ Member not found');
        }
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
}

deleteMember();