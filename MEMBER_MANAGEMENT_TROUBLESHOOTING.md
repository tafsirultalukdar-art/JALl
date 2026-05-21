# 🔧 Member Management Troubleshooting Guide

## সমস্যা: Admin Panel এর Manage Member ফিচার কাজ করছে না

### 🔍 সমস্যা নির্ণয়ের ধাপসমূহ:

## ধাপ ১: Server এবং Database Connection চেক করুন

```bash
# Terminal এ এই commands চালান:

# 1. Server চালু আছে কিনা চেক করুন
node server.js

# 2. Database connection test করুন
node debug-members.js

# 3. Member data আছে কিনা দেখুন
node check-server.js
```

## ধাপ ২: API Endpoints Test করুন

1. Browser এ যান: `http://localhost:3002/test-member-api.html`
2. সব test buttons click করুন
3. Response দেখুন

## ধাপ ৩: Sample Data তৈরি করুন (যদি কোন data না থাকে)

```bash
# Sample members এবং applications তৈরি করুন
node fix-member-management.js
```

## ধাপ ৪: Admin Panel Access করুন

1. `http://localhost:3002/admin/index.html` এ যান
2. Admin login করুন
3. `http://localhost:3002/admin/manage-members.html` এ যান

## 🚨 সাধারণ সমস্যা ও সমাধান:

### সমস্যা ১: "Loading..." দেখাচ্ছে কিন্তু data আসছে না
**সমাধান:**
- Browser console (F12) খুলুন
- Network tab এ API calls দেখুন
- Error messages check করুন

### সমস্যা ২: 401 Unauthorized Error
**সমাধান:**
- Admin login করুন আবার
- Cookie clear করুন
- Browser restart করুন

### সমস্যা ৩: Database Connection Error
**সমাধান:**
- `.env` ফাইলে `MONGODB_URI` check করুন
- MongoDB service চালু আছে কিনা দেখুন
- Internet connection check করুন (MongoDB Atlas এর জন্য)

### সমস্যা ৪: কোন Member/Application data নেই
**সমাধান:**
```bash
node fix-member-management.js
```

## 🔧 Manual Fix Commands:

### Database Reset (সাবধানে ব্যবহার করুন):
```javascript
// MongoDB shell এ:
use jagroto-library
db.members.deleteMany({})
db.memberapplications.deleteMany({})
```

### Sample Data Insert:
```bash
node fix-member-management.js
```

## 📝 Debug Information:

### API Endpoints যেগুলো কাজ করা উচিত:
- `GET /api/application/pending` - Pending applications
- `GET /api/admin/members/all` - All members
- `GET /api/admin/members/:id` - Member details
- `POST /api/application/:id/approve` - Approve application
- `POST /api/application/:id/reject` - Reject application

### Required Headers:
```javascript
{
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
}
```

## 🎯 Quick Fix Checklist:

- [ ] Server চালু আছে (port 3002)
- [ ] Database connected
- [ ] Admin logged in
- [ ] Sample data আছে
- [ ] API endpoints respond করছে
- [ ] Browser console এ error নেই

## 📞 যদি এখনও সমস্যা থাকে:

1. Browser console এর screenshot নিন
2. Network tab এর API calls দেখুন
3. Server terminal এর logs check করুন
4. `debug-members.js` run করে output দেখুন

## 🔄 Complete Reset Process:

```bash
# 1. Stop server (Ctrl+C)
# 2. Clear data (optional)
node debug-members.js

# 3. Create fresh data
node fix-member-management.js

# 4. Restart server
node server.js

# 5. Test admin panel
# Go to: http://localhost:3002/admin/manage-members.html
```

---

**সফল হলে আপনি দেখতে পাবেন:**
- Pending Applications tab এ sample applications
- Registered Members tab এ sample members
- সব buttons এবং features কাজ করছে

**এখনও সমস্যা থাকলে `test-member-api.html` দিয়ে API test করুন।**