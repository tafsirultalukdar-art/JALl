// Alternative: Outlook/Hotmail SMTP (No app password needed)
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransporter({
    service: 'hotmail', // or 'outlook'
    auth: {
        user: 'your-hotmail@outlook.com',
        pass: 'your-regular-password'
    }
});

// Test
transporter.sendMail({
    from: 'your-hotmail@outlook.com',
    to: 'tafsirultalukdarluvdo@gmail.com',
    subject: 'Test from Outlook',
    text: 'This works without app password!'
}).then(result => {
    console.log('✅ Outlook email sent:', result.messageId);
}).catch(error => {
    console.error('❌ Error:', error.message);
});