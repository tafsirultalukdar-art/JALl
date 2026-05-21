const axios = require('axios');

class SMSService {
    constructor() {
        // SSL Wireless SMS Gateway (Popular in Bangladesh)
        this.sslConfig = {
            apiToken: process.env.SSL_SMS_API_TOKEN,
            sid: process.env.SSL_SMS_SID,
            url: 'https://smsplus.sslwireless.com/api/v3/send-sms'
        };

        // Bulk SMS BD Gateway
        this.bulkSMSConfig = {
            username: process.env.BULKSMS_USERNAME,
            password: process.env.BULKSMS_PASSWORD,
            url: 'http://66.45.237.70/api.php'
        };

        // Twilio (International backup)
        this.twilioConfig = {
            accountSid: process.env.TWILIO_ACCOUNT_SID,
            authToken: process.env.TWILIO_AUTH_TOKEN,
            phoneNumber: process.env.TWILIO_PHONE_NUMBER,
            url: `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`
        };
    }

    // Format Bangladeshi phone number
    formatBDPhone(phone) {
        // Remove any non-digit characters
        let cleanPhone = phone.replace(/\D/g, '');
        
        // If starts with 88, remove it
        if (cleanPhone.startsWith('88')) {
            cleanPhone = cleanPhone.substring(2);
        }
        
        // If starts with 0, remove it
        if (cleanPhone.startsWith('0')) {
            cleanPhone = cleanPhone.substring(1);
        }
        
        // Add 88 prefix for international format
        return '88' + cleanPhone;
    }

    // Send SMS via SSL Wireless
    async sendViaSSL(phone, message) {
        try {
            if (!this.sslConfig.apiToken || !this.sslConfig.sid) {
                throw new Error('SSL Wireless credentials not configured');
            }

            const formattedPhone = this.formatBDPhone(phone);
            
            const response = await axios.post(this.sslConfig.url, {
                api_token: this.sslConfig.apiToken,
                sid: this.sslConfig.sid,
                msisdn: formattedPhone,
                sms: message,
                csms_id: Date.now().toString()
            });

            return {
                success: true,
                provider: 'SSL Wireless',
                response: response.data
            };
        } catch (error) {
            console.error('SSL SMS Error:', error.message);
            return {
                success: false,
                provider: 'SSL Wireless',
                error: error.message
            };
        }
    }

    // Send SMS via Bulk SMS BD
    async sendViaBulkSMS(phone, message) {
        try {
            if (!this.bulkSMSConfig.username || !this.bulkSMSConfig.password) {
                throw new Error('Bulk SMS BD credentials not configured');
            }

            const formattedPhone = this.formatBDPhone(phone);
            
            const params = new URLSearchParams({
                username: this.bulkSMSConfig.username,
                password: this.bulkSMSConfig.password,
                number: formattedPhone,
                message: message
            });

            const response = await axios.post(this.bulkSMSConfig.url, params);

            return {
                success: true,
                provider: 'Bulk SMS BD',
                response: response.data
            };
        } catch (error) {
            console.error('Bulk SMS Error:', error.message);
            return {
                success: false,
                provider: 'Bulk SMS BD',
                error: error.message
            };
        }
    }

    // Send SMS via Twilio (International backup)
    async sendViaTwilio(phone, message) {
        try {
            if (!this.twilioConfig.accountSid || !this.twilioConfig.authToken) {
                throw new Error('Twilio credentials not configured');
            }

            const formattedPhone = '+' + this.formatBDPhone(phone);
            
            const params = new URLSearchParams({
                To: formattedPhone,
                From: this.twilioConfig.phoneNumber,
                Body: message
            });

            const response = await axios.post(this.twilioConfig.url, params, {
                auth: {
                    username: this.twilioConfig.accountSid,
                    password: this.twilioConfig.authToken
                }
            });

            return {
                success: true,
                provider: 'Twilio',
                response: response.data
            };
        } catch (error) {
            console.error('Twilio SMS Error:', error.message);
            return {
                success: false,
                provider: 'Twilio',
                error: error.message
            };
        }
    }

    // Main SMS sending method with fallback
    async sendSMS(phone, message, options = {}) {
        const { preferredProvider = 'ssl' } = options;
        
        console.log(`Attempting to send SMS to ${phone}: ${message}`);
        
        // Try providers in order of preference
        const providers = [];
        
        if (preferredProvider === 'ssl') {
            providers.push('ssl', 'bulksms', 'twilio');
        } else if (preferredProvider === 'bulksms') {
            providers.push('bulksms', 'ssl', 'twilio');
        } else {
            providers.push('twilio', 'ssl', 'bulksms');
        }

        for (const provider of providers) {
            let result;
            
            switch (provider) {
                case 'ssl':
                    result = await this.sendViaSSL(phone, message);
                    break;
                case 'bulksms':
                    result = await this.sendViaBulkSMS(phone, message);
                    break;
                case 'twilio':
                    result = await this.sendViaTwilio(phone, message);
                    break;
            }

            if (result.success) {
                console.log(`SMS sent successfully via ${result.provider}`);
                return result;
            } else {
                console.log(`Failed to send via ${result.provider}: ${result.error}`);
            }
        }

        // All providers failed
        return {
            success: false,
            error: 'All SMS providers failed',
            providers: providers
        };
    }

    // Send member approval SMS
    async sendMemberApprovalSMS(phone, memberName, memberId) {
        const message = `🎉 অভিনন্দন ${memberName}! 

আপনার জাগ্রত আছিম লাইব্রেরির সদস্যপদ অনুমোদিত হয়েছে।

সদস্য আইডি: ${memberId}

এই আইডি দিয়ে আপনি লাইব্রেরির সকল সেবা নিতে পারবেন। লগইন করতে আপনার সদস্য আইডি এবং পাসওয়ার্ড ব্যবহার করুন।

ধন্যবাদ
জাগ্রত আছিম লাইব্রেরি
আছিম, ফুলবাড়িয়া, ময়মনসিংহ`;

        return await this.sendSMS(phone, message);
    }

    // Send member rejection SMS
    async sendMemberRejectionSMS(phone, memberName, reason = '') {
        const message = `দুঃখিত ${memberName},

আপনার জাগ্রত আছিম লাইব্রেরির সদস্যপদের আবেদন প্রত্যাখ্যাত হয়েছে।

${reason ? `কারণ: ${reason}` : ''}

আরো তথ্যের জন্য লাইব্রেরিতে যোগাযোগ করুন।

জাগ্রত আছিম লাইব্রেরি
আছিম, ফুলবাড়িয়া, ময়মনসিংহ`;

        return await this.sendSMS(phone, message);
    }

    // Send book reminder SMS
    async sendBookReminderSMS(phone, memberName, bookTitle, dueDate) {
        const message = `প্রিয় ${memberName},

আপনার ধার নেওয়া বই "${bookTitle}" ফেরত দেওয়ার সময় হয়েছে।

ফেরত দেওয়ার তারিখ: ${dueDate}

অনুগ্রহ করে যত তাড়াতাড়ি সম্ভব বইটি ফেরত দিন।

জাগ্রত আছিম লাইব্রেরি`;

        return await this.sendSMS(phone, message);
    }

    // Send general notification SMS
    async sendNotificationSMS(phone, title, message) {
        const smsText = `${title}

${message}

জাগ্রত আছিম লাইব্রেরি
আছিম, ফুলবাড়িয়া, ময়মনসিংহ`;

        return await this.sendSMS(phone, smsText);
    }
}

module.exports = new SMSService();