const nodemailer = require('nodemailer');

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
    }

    // Send member approval email
    async sendMemberApprovalEmail(email, memberName, memberId) {
        if (!email) return { success: false, error: 'No email provided' };

        const mailOptions = {
            from: `"জাগ্রত আছিম লাইব্রেরি" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: '🎉 সদস্যপদ অনুমোদিত হয়েছে - জাগ্রত আছিম লাইব্রেরি',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9;">
                    <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h1 style="color: #2c3e50; margin: 0;">🎉 অভিনন্দন!</h1>
                            <h2 style="color: #3498db; margin: 10px 0;">জাগ্রত আছিম লাইব্রেরি</h2>
                        </div>
                        
                        <div style="background: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #27ae60; margin: 0 0 10px 0;">✅ আপনার সদস্যপদ অনুমোদিত হয়েছে!</h3>
                            <p style="margin: 0; font-size: 16px;">প্রিয় ${memberName}, আপনার লাইব্রেরি সদস্যপদের আবেদন সফলভাবে অনুমোদিত হয়েছে।</p>
                        </div>
                        
                        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
                            <h3 style="color: #2c3e50; margin: 0 0 15px 0;">📋 আপনার সদস্য তথ্য</h3>
                            <div style="background: #3498db; color: white; padding: 15px; border-radius: 5px; font-size: 18px; font-weight: bold;">
                                সদস্য আইডি: ${memberId}
                            </div>
                            <p style="margin: 15px 0 0 0; color: #7f8c8d;">এই আইডি দিয়ে লগইন করুন</p>
                        </div>
                        
                        <div style="text-align: center; margin: 30px 0;">
                            <a href="${process.env.WEBSITE_URL || 'http://localhost:3002'}/pages/member-login.html" 
                               style="background: #27ae60; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                                🚪 এখনই লগইন করুন
                            </a>
                        </div>
                        
                        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                            <h4 style="color: #856404; margin: 0 0 10px 0;">📚 এখন আপনি পারবেন:</h4>
                            <ul style="color: #856404; margin: 0; padding-left: 20px;">
                                <li>বই খোঁজা এবং পড়া</li>
                                <li>বই ধার নেওয়া</li>
                                <li>ইভেন্টে অংশগ্রহণ</li>
                                <li>লাইব্রেরির সকল সেবা নেওয়া</li>
                            </ul>
                        </div>
                        
                        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #7f8c8d; margin: 0; font-size: 14px;">
                                জাগ্রত আছিম লাইব্রেরি<br>
                                আছিম, ফুলবাড়িয়া, ময়মনসিংহ<br>
                                📧 ${process.env.EMAIL_USER}
                            </p>
                        </div>
                    </div>
                </div>
            `
        };

        try {
            await this.transporter.sendMail(mailOptions);
            return { success: true, provider: 'Gmail SMTP' };
        } catch (error) {
            console.error('Email send error:', error);
            return { success: false, error: error.message };
        }
    }

    // Send member rejection email
    async sendMemberRejectionEmail(email, memberName, reason = '') {
        if (!email) return { success: false, error: 'No email provided' };

        const mailOptions = {
            from: `"জাগ্রত আছিম লাইব্রেরি" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: '📋 সদস্যপদের আবেদন সম্পর্কে - জাগ্রত আছিম লাইব্রেরি',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9;">
                    <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h2 style="color: #3498db; margin: 10px 0;">জাগ্রত আছিম লাইব্রেরি</h2>
                        </div>
                        
                        <div style="background: #ffeaa7; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #d63031; margin: 0 0 10px 0;">📋 আবেদন সম্পর্কে</h3>
                            <p style="margin: 0; font-size: 16px;">প্রিয় ${memberName}, দুঃখিত আপনার সদস্যপদের আবেদন এই মুহূর্তে অনুমোদন করা যায়নি।</p>
                        </div>
                        
                        ${reason ? `
                        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h4 style="color: #2c3e50; margin: 0 0 10px 0;">কারণ:</h4>
                            <p style="margin: 0; color: #7f8c8d;">${reason}</p>
                        </div>
                        ` : ''}
                        
                        <div style="background: #e8f4fd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h4 style="color: #3498db; margin: 0 0 10px 0;">📞 যোগাযোগ করুন</h4>
                            <p style="margin: 0; color: #2c3e50;">
                                আরো তথ্যের জন্য লাইব্রেরিতে সরাসরি যোগাযোগ করুন অথবা 
                                <a href="${process.env.WEBSITE_URL || 'http://localhost:3002'}/pages/complain.html" style="color: #3498db;">ফিডব্যাক পাঠান</a>।
                            </p>
                        </div>
                        
                        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #7f8c8d; margin: 0; font-size: 14px;">
                                জাগ্রত আছিম লাইব্রেরি<br>
                                আছিম, ফুলবাড়িয়া, ময়মনসিংহ<br>
                                📧 ${process.env.EMAIL_USER}
                            </p>
                        </div>
                    </div>
                </div>
            `
        };

        try {
            await this.transporter.sendMail(mailOptions);
            return { success: true, provider: 'Gmail SMTP' };
        } catch (error) {
            console.error('Email send error:', error);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new EmailService();