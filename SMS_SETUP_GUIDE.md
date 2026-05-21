# 📱 SMS Notification Setup Guide
## জাগ্রত আছিম লাইব্রেরি ম্যানেজমেন্ট সিস্টেম

এই গাইড অনুসরণ করে আপনি SMS notification system সেটআপ করতে পারবেন যাতে member approval/rejection এর সময় automatic SMS যায়।

---

## 🎯 Features | বৈশিষ্ট্য

- ✅ **Automatic SMS on Member Approval** - সদস্য অনুমোদনের সময় automatic SMS
- ✅ **Automatic SMS on Member Rejection** - সদস্য প্রত্যাখ্যানের সময় automatic SMS  
- ✅ **Multiple Gateway Support** - একাধিক SMS gateway support
- ✅ **Fallback System** - একটি gateway fail হলে অন্যটি try করবে
- ✅ **Test SMS Feature** - Admin panel থেকে test SMS পাঠানো যাবে
- ✅ **Bangladesh Phone Format** - বাংলাদেশী ফোন নম্বর format support

---

## 🔧 Supported SMS Gateways

### 1. SSL Wireless (সবচেয়ে জনপ্রিয়)
- **Website**: https://sslwireless.com
- **API Documentation**: https://developer.sslwireless.com
- **Cost**: প্রতি SMS প্রায় ০.৫০ টাকা
- **Reliability**: ⭐⭐⭐⭐⭐

### 2. Bulk SMS BD
- **Website**: http://bulksmsbd.net
- **Cost**: প্রতি SMS প্রায় ০.৪০ টাকা  
- **Reliability**: ⭐⭐⭐⭐

### 3. Twilio (International Backup)
- **Website**: https://twilio.com
- **Cost**: প্রতি SMS প্রায় ৮ টাকা
- **Reliability**: ⭐⭐⭐⭐⭐

---

## 📋 Setup Instructions

### Step 1: Choose SMS Gateway

**SSL Wireless (Recommended):**
1. SSL Wireless এর website এ যান: https://sslwireless.com
2. SMS API service এর জন্য account তৈরি করুন
3. API Token এবং SID collect করুন
4. Minimum balance রাখুন (১০০০ টাকা recommended)

**Bulk SMS BD:**
1. http://bulksmsbd.net এ যান
2. Account তৈরি করুন
3. Username এবং Password note করুন
4. Balance recharge করুন

### Step 2: Configure Environment Variables

আপনার `.env` ফাইলে নিচের configuration যোগ করুন:

```env
# Website URL (SMS এ link পাঠানোর জন্য)
WEBSITE_URL=http://localhost:3002

# SSL Wireless Configuration
SSL_SMS_API_TOKEN=your-ssl-wireless-api-token-here
SSL_SMS_SID=your-ssl-wireless-sid-here

# Bulk SMS BD Configuration (Optional)
BULKSMS_USERNAME=your-bulksms-username
BULKSMS_PASSWORD=your-bulksms-password

# Twilio Configuration (Optional - International backup)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number
```

### Step 3: Restart Server

Configuration যোগ করার পর server restart করুন:

```bash
npm start
```

### Step 4: Test SMS Service

1. Admin Dashboard এ login করুন
2. "SMS Settings" card এ click করুন
3. SMS Status check করুন
4. Test SMS পাঠিয়ে দেখুন

---

## 🔍 How It Works | কিভাবে কাজ করে

### Member Approval Process:

1. **Admin approves member** → Member এর status "Approved" হয়
2. **SMS automatically sent** → Member এর phone এ SMS যায়
3. **SMS contains:**
   - 🎉 Congratulations message
   - 📱 Member ID (JAL-0001 format)
   - 🔑 Password hint (phone number)
   - 🔗 Login link

### Member Rejection Process:

1. **Admin rejects member** → Member এর status "Rejected" হয়
2. **SMS automatically sent** → Member এর phone এ SMS যায়
3. **SMS contains:**
   - 😔 Rejection message
   - 📝 Reason (if provided)
   - 📞 Contact information

---

## 📱 SMS Message Examples

### Approval SMS:
```
🎉 জাগ্রত আছিম লাইব্রেরি
আপনার সদস্যপদ অনুমোদিত হয়েছে!

সদস্য ID: JAL-0001
পাসওয়ার্ড: আপনার ফোন নম্বর

লগইন: http://localhost:3002/pages/member-login.html

ধন্যবাদ!
- জাগ্রত আছিম লাইব্রেরি
```

### Rejection SMS:
```
জাগ্রত আছিম লাইব্রেরি

দুঃখিত, আপনার সদস্যপদের আবেদন প্রত্যাখ্যান করা হয়েছে।

কারণ: অসম্পূর্ণ তথ্য

আরও তথ্যের জন্য লাইব্রেরিতে যোগাযোগ করুন।

ধন্যবাদ!
- জাগ্রত আছিম লাইব্রেরি
```

---

## 🛠️ Troubleshooting

### Common Issues:

**1. SMS not sending:**
- Check internet connection
- Verify API credentials in .env file
- Check SMS gateway balance
- Restart server after .env changes

**2. Wrong phone number format:**
- SMS service automatically formats BD numbers
- Supports: 01712345678, +8801712345678, 8801712345678

**3. Gateway timeout:**
- System will try fallback gateways
- Check gateway status in admin panel

**4. SMS delivery delay:**
- Normal delay: 1-5 minutes
- Peak time delay: 5-15 minutes
- Check with gateway provider for issues

### Debug Steps:

1. **Check SMS Status:**
   ```
   Admin Dashboard → SMS Settings → Check Status
   ```

2. **Test SMS:**
   ```
   Admin Dashboard → SMS Settings → Send Test SMS
   ```

3. **Check Server Logs:**
   ```bash
   # Check for SMS related errors
   npm start
   # Look for SMS success/error messages
   ```

4. **Verify Environment Variables:**
   ```bash
   # Make sure .env file has correct values
   # No spaces around = sign
   # No quotes unless needed
   ```

---

## 💰 Cost Estimation

### SSL Wireless:
- **Per SMS**: ৳0.50
- **100 members**: ৳50
- **500 members**: ৳250
- **1000 members**: ৳500

### Bulk SMS BD:
- **Per SMS**: ৳0.40
- **100 members**: ৳40
- **500 members**: ৳200
- **1000 members**: ৳400

### Recommendations:
- Start with ৳500 balance
- Monitor usage monthly
- Set up auto-recharge if available

---

## 🔒 Security Best Practices

1. **Keep API credentials secure:**
   - Never commit .env file to git
   - Use strong passwords
   - Regularly rotate API keys

2. **Monitor SMS usage:**
   - Check monthly reports
   - Set usage alerts
   - Monitor for unusual activity

3. **Backup gateway:**
   - Configure multiple gateways
   - Test fallback system regularly

---

## 📞 Support Contacts

### SMS Gateway Support:

**SSL Wireless:**
- Phone: +880-2-8836000
- Email: support@sslwireless.com
- Live Chat: Available on website

**Bulk SMS BD:**
- Phone: +880-1711-000000
- Email: support@bulksmsbd.net

### Technical Support:

**Library Management System:**
- Developer: Tafsirul Talukder
- Facebook: https://www.facebook.com/profile.php?id=61554252797400
- Email: Contact through Facebook

---

## 🚀 Advanced Configuration

### Custom SMS Templates:

SMS templates can be customized in `services/smsService.js`:

```javascript
// Approval SMS template
const message = `🎉 জাগ্রত আছিম লাইব্রেরি
আপনার সদস্যপদ অনুমোদিত হয়েছে!

সদস্য ID: ${member.memberId}
পাসওয়ার্ড: আপনার ফোন নম্বর

লগইন: ${process.env.WEBSITE_URL}/pages/member-login.html

ধন্যবাদ!`;
```

### Adding New Gateway:

1. Add gateway configuration to `smsService.js`
2. Implement send method
3. Add to fallback chain
4. Test thoroughly

---

## ✅ Testing Checklist

Before going live, test these scenarios:

- [ ] Member approval SMS
- [ ] Member rejection SMS  
- [ ] Test SMS from admin panel
- [ ] Phone number format validation
- [ ] Gateway fallback system
- [ ] SMS delivery confirmation
- [ ] Error handling
- [ ] Balance monitoring

---

## 📈 Monitoring & Analytics

### Track SMS Performance:

1. **Delivery Rate**: Monitor successful deliveries
2. **Response Time**: Track SMS sending speed
3. **Cost Analysis**: Monitor monthly SMS costs
4. **Error Rates**: Track failed SMS attempts

### Logs to Monitor:

```bash
# Success logs
SMS sent successfully via SSL Wireless to 01712345678

# Error logs  
Failed to send approval SMS to John Doe: Insufficient balance

# Gateway status
All SMS gateways failed: SSL: Invalid API token, Bulk SMS: Connection timeout
```

---

**Made with ❤️ for Jagroto Assim Library**

*Last Updated: November 2025*