const nodemailer = require('nodemailer');
require('dotenv').config();

async function directTest() {
    console.log('Direct nodemailer test...');
    console.log('EMAIL_USER:', process.env.EMAIL_USER);
    console.log('EMAIL_PASS length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'tafsirultalukder@gmail.com',
            pass: 'oajbohemzujhqign'
        }
    });

    try {
        const result = await transporter.sendMail({
            from: 'tafsirultalukder@gmail.com',
            to: 'tafsirultalukdarluvdo@gmail.com',
            subject: 'Test Email',
            text: 'This is a test email'
        });
        
        console.log('✅ Email sent:', result.messageId);
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

directTest();