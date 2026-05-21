const nodemailer = require('nodemailer');

async function testMultipleConfigs() {
    const configs = [
        {
            name: 'Config 1: Service Gmail',
            config: {
                service: 'gmail',
                auth: {
                    user: 'tafsirultalukder@gmail.com',
                    pass: 'oajbohemzujhqign'
                }
            }
        },
        {
            name: 'Config 2: SMTP with TLS',
            config: {
                host: 'smtp.gmail.com',
                port: 587,
                secure: false,
                auth: {
                    user: 'tafsirultalukder@gmail.com',
                    pass: 'oajbohemzujhqign'
                },
                tls: {
                    rejectUnauthorized: false
                }
            }
        },
        {
            name: 'Config 3: SMTP 465',
            config: {
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: {
                    user: 'tafsirultalukder@gmail.com',
                    pass: 'oajbohemzujhqign'
                }
            }
        }
    ];

    for (const { name, config } of configs) {
        console.log(`\n🧪 Testing ${name}...`);
        
        try {
            const transporter = nodemailer.createTransport(config);
            
            const result = await transporter.sendMail({
                from: 'tafsirultalukder@gmail.com',
                to: 'tafsirultalukdarluvdo@gmail.com',
                subject: `Test: ${name}`,
                text: 'Test email from library system'
            });
            
            console.log(`✅ ${name} SUCCESS:`, result.messageId);
            return config; // Return working config
            
        } catch (error) {
            console.log(`❌ ${name} FAILED:`, error.message);
        }
    }
    
    console.log('\n❌ All configurations failed');
    return null;
}

testMultipleConfigs();