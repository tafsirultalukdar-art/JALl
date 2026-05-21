// Test email service directly
const emailService = require('./utils/emailService');
require('dotenv').config();

async function testEmail() {
    try {
        console.log('🧪 Testing email service...');
        console.log('EMAIL_USER:', process.env.EMAIL_USER);
        console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? 'SET' : 'NOT SET');
        console.log('From:', process.env.EMAIL_USER);
        console.log('To: tafsirultalukdarluvdo@gmail.com');
        
        const result = await emailService.sendMemberApprovalEmail(
            'tafsirultalukdarluvdo@gmail.com',
            'Tafsirul Talukdar',
            'JAL-2025-TEST'
        );
        
        console.log('\n📧 Email Result:', result);
        
        if (result.success) {
            console.log('✅ Email sent successfully!');
        } else {
            console.log('❌ Email failed:', result.error);
        }
        
    } catch (error) {
        console.error('❌ Test Error:', error.message);
    }
}

testEmail();