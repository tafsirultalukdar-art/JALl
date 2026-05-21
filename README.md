# 📚 Jagroto Assim Library Management System
### জাগ্রত আছিম লাইব্রেরি ম্যানেজমেন্ট সিস্টেম

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/mongodb-%3E%3D4.4-green.svg)](https://mongodb.com)

---

## 🌟 Overview | সংক্ষিপ্ত বিবরণ

Jagroto Assim Library Management System হলো একটি সম্পূর্ণ ওয়েব-বেসড লাইব্রেরি ম্যানেজমেন্ট সল্যুশন যা Assim, Fulbaria, Mymensingh এর জাগ্রত আছিম লাইব্রেরির জন্য তৈরি করা হয়েছে।

### 🎯 Key Features | মূল বৈশিষ্ট্য

- 📖 **Book Management** - বই যোগ, সম্পাদনা, মুছে ফেলা এবং সার্চ
- 👥 **Member Management** - সদস্য রেজিস্ট্রেশন, প্রোফাইল ম্যানেজমেন্ট
- 🔄 **Borrowing System** - বই ধার দেওয়া এবং ফেরত নেওয়ার সম্পূর্ণ সিস্টেম
- 📅 **Event Management** - লাইব্রেরি ইভেন্ট তৈরি এবং ম্যানেজ করা
- 💬 **Feedback System** - সদস্যদের ফিডব্যাক এবং অভিযোগ সংগ্রহ
- 📱 **SMS Notifications** - সদস্য অনুমোদন/প্রত্যাখ্যানের automatic SMS
- 🔐 **Secure Authentication** - JWT-based নিরাপদ লগইন সিস্টেম
- 📊 **Admin Dashboard** - সম্পূর্ণ Analytics এবং রিপোর্টিং
- 📱 **Responsive Design** - Mobile, Tablet, Desktop সব ডিভাইসের জন্য

---

## 📋 Table of Contents

1. [Installation](#-installation--ইনস্টলেশন)
2. [Project Structure](#-project-structure)
3. [Configuration](#-configuration)
4. [Usage](#-usage)
5. [API Documentation](#-api-documentation)
6. [Algorithms](#-algorithms-documentation)
7. [Security](#-security)
8. [Contributing](#-contributing)
9. [Credits](#-credits)
10. [License](#-license)

---

## 🚀 Installation | ইনস্টলেশন

### Prerequisites | প্রয়োজনীয় সফটওয়্যার

```bash
Node.js >= 14.0.0
MongoDB >= 4.4
npm >= 6.0.0
Git
```

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd Jagroto
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Configuration

`.env` ফাইল তৈরি করুন এবং নিচের কনফিগারেশন যোগ করুন:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/jagroto-library
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/jagroto-library

# Server Configuration
PORT=3002
NODE_ENV=development

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-here-change-this

# Session Configuration
SESSION_EXPIRY=7d

# Admin Configuration
ADMIN_EMAIL=admin@jagrotolibrary.com
ADMIN_PASSWORD=changethispassword

# SMS Configuration (Optional - for automatic notifications)
# SSL Wireless SMS Gateway (Popular in Bangladesh)
SSL_SMS_API_TOKEN=your-ssl-wireless-api-token
SSL_SMS_SID=your-ssl-wireless-sid

# Bulk SMS BD Gateway
BULKSMS_USERNAME=your-bulksms-username
BULKSMS_PASSWORD=your-bulksms-password

# Twilio SMS (International backup)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number
```

### Step 4: Database Setup

```bash
# Seed initial data (optional)
node seed.js
```

### Step 5: Run the Application

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

সার্ভার চালু হবে: **http://localhost:3002**

---

## 📁 Project Structure

```
Jagroto/
│
├── admin/                      # Admin panel files
│   ├── index.html             # Admin login page
│   ├── dashboard.html         # Admin dashboard
│   └── ...
│
├── css/                        # Stylesheets
│   ├── styles.css             # Main styles
│   ├── responsive-utils.css   # Responsive utilities
│   ├── enhanced-responsive.css # Enhanced responsive design
│   └── ...
│
├── js/                         # JavaScript files
│   ├── api.js                 # API functions
│   ├── member-auth.js         # Authentication logic
│   ├── books.js               # Book management
│   ├── admin.js               # Admin functionality
│   └── ...
│
├── pages/                      # Public pages
│   ├── books.html             # Books listing page
│   ├── events.html            # Events page
│   ├── member-login.html      # Member login
│   ├── register.html          # Member registration
│   ├── member-dashboard.html  # Member dashboard
│   └── ...
│
├── models/                     # MongoDB models
│   ├── Book.js                # Book schema
│   ├── Member.js              # Member schema
│   ├── Event.js               # Event schema
│   └── ...
│
├── routes/                     # API routes
│   ├── authRoutes.js          # Authentication routes
│   ├── bookRoutes.js          # Book routes
│   ├── eventRoutes.js         # Event routes
│   └── ...
│
├── middleware/                 # Express middleware
│   ├── authMiddleware.js      # Auth verification
│   └── ...
│
├── uploads/                    # User uploaded files
├── images/                     # Static images
│
├── server.js                   # Main server file
├── seed.js                     # Database seeding script
├── package.json                # Node dependencies
├── .env                        # Environment variables
├── .gitignore                  # Git ignore file
│
├── ALGORITHMS_DOCUMENTATION.md # Complete algorithms guide
├── RESPONSIVE_IMPLEMENTATION.md # Responsive design guide
├── FOOTER_SETUP_GUIDE.md       # Footer setup guide
└── README.md                   # This file
```

---

## ⚙️ Configuration

### Database Configuration

MongoDB connection string টি `.env` ফাইলে সেট করুন:

```env
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/jagroto-library

# MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jagroto-library?retryWrites=true&w=majority
```

### Security Configuration

```env
# JWT Secret - একটি শক্তিশালী র্যান্ডম স্ট্রিং ব্যবহার করুন
JWT_SECRET=generate-a-long-random-string-here

# Session Expiry (7 days)
SESSION_EXPIRY=7d

# CORS - Allowed origins
ALLOWED_ORIGINS=http://localhost:3002,https://yourdomain.com
```

### Port Configuration

Default port হলো 3002. পরিবর্তন করতে:

```env
PORT=3002
```

---

## 📖 Usage

### For Members | সদস্যদের জন্য

1. **Registration** - `pages/register.html` এ গিয়ে নতুন একাউন্ট তৈরি করুন
2. **Login** - `pages/member-login.html` থেকে লগইন করুন
3. **Browse Books** - `pages/member-books.html` থেকে বই ব্রাউজ করুন
4. **Dashboard** - `pages/member-dashboard.html` এ আপনার ড্যাশবোর্ড দেখুন

### For Admins | অ্যাডমিনদের জন্য

1. **Admin Login** - `admin/index.html` থেকে লগইন করুন
2. **Manage Books** - বই যোগ, সম্পাদনা, মুছে ফেলুন
3. **Manage Members** - সদস্য তথ্য দেখুন এবং ম্যানেজ করুন
4. **View Analytics** - Dashboard এ সম্পূর্ণ analytics দেখুন
5. **Handle Feedback** - সদস্যদের ফিডব্যাক ম্যানেজ করুন

---

## 🔌 API Documentation

### Base URL

```
http://localhost:3002/api
```

### Authentication Endpoints

#### Member Registration
```http
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "01712345678",
  "password": "SecurePass123!",
  "presentAddress": "123 Main St",
  "village": "Assim",
  "postOffice": "Fulbaria",
  "upazila": "Fulbaria",
  "district": "Mymensingh"
}
```

#### Member Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "memberId": "JAL-2025-0001",
  "password": "SecurePass123!"
}
```

#### Admin Login
```http
POST /api/admin/login
Content-Type: application/json

{
  "email": "admin@jagrotolibrary.com",
  "password": "adminpassword"
}
```

### Books Endpoints

#### Get All Books
```http
GET /api/books
X-Requested-With: XMLHttpRequest
```

#### Create Book (Admin only)
```http
POST /api/books
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookId": "BK-001",
  "name": "Book Title",
  "writer": "Author Name",
  "catalog": "Fiction",
  "quantity": 5
}
```

#### Update Book (Admin only)
```http
PUT /api/books/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 10
}
```

#### Delete Book (Admin only)
```http
DELETE /api/books/:id
Authorization: Bearer <token>
```

### Events Endpoints

#### Get All Events
```http
GET /api/events
```

#### Create Event (Admin only)
```http
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Book Fair 2025",
  "description": "Annual book fair",
  "startDate": "2025-03-01",
  "endDate": "2025-03-07",
  "location": "Jagroto Assim Library"
}
```

### Feedback Endpoints

#### Submit Feedback
```http
POST /api/feedbacks
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Suggestion",
  "message": "Great library!"
}
```

#### Get All Feedbacks (Admin only)
```http
GET /api/feedbacks
Authorization: Bearer <token>
```

---

## 🧮 Algorithms Documentation

সম্পূর্ণ Algorithm Documentation দেখুন: **[ALGORITHMS_DOCUMENTATION.md](ALGORITHMS_DOCUMENTATION.md)**

এই ডকুমেন্টেশনে রয়েছে:

- Homepage algorithms (Stats loading, Authentication)
- Books page algorithms (Search, Sort, Pagination)
- Events page algorithms (Filtering, Status classification)
- Member dashboard algorithms (Data aggregation, Notifications)
- Login/Registration algorithms (Validation, Password strength)
- Admin dashboard algorithms (Analytics, Inventory management)
- Search algorithms (Global search, Auto-complete)
- Book borrowing algorithms (Request, Return, Recommendations)
- Performance optimization algorithms (Lazy loading, Caching)

প্রতিটি algorithm এ রয়েছে:
- Purpose (উদ্দেশ্য)
- Step-by-step logic
- Time & Space Complexity
- Implementation guidelines

---

## 🔒 Security

### Security Features

1. **JWT Authentication** - Secure token-based authentication
2. **Password Hashing** - bcrypt দিয়ে password hash করা হয়
3. **CSRF Protection** - Cross-Site Request Forgery protection
4. **Helmet.js** - HTTP headers security
5. **Rate Limiting** - API rate limiting (100 requests/15 minutes)
6. **CORS** - Cross-Origin Resource Sharing configuration
7. **XSS Protection** - Input sanitization
8. **SQL Injection Prevention** - MongoDB parameterized queries

### Security Best Practices

```javascript
// Always use HTTPS in production
// Never commit .env file to git
// Regularly update dependencies
// Use strong JWT secrets
// Implement proper error handling
// Log security events
```

### Recommended Environment Variables

```env
NODE_ENV=production
JWT_SECRET=<generate-strong-random-256-bit-key>
SESSION_EXPIRY=7d
ALLOWED_ORIGINS=https://yourdomain.com
```

---

## 🎨 Responsive Design

এই প্রজেক্টে mobile-first responsive design approach ব্যবহার করা হয়েছে।

### Breakpoints

```css
/* Mobile First */
Base: 0px - 767px (Mobile)
Tablet: 768px - 1023px
Desktop: 1024px+
Large Desktop: 1440px+
```

বিস্তারিত দেখুন: **[RESPONSIVE_IMPLEMENTATION.md](RESPONSIVE_IMPLEMENTATION.md)**

---

## 🧪 Testing

### Run Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- test-integration.js

# Frontend tests (open in browser)
# Open: test-frontend.html
```

### Testing Checklist

- [ ] User registration flow
- [ ] Login/Logout functionality
- [ ] Book search and filter
- [ ] Event creation and display
- [ ] Feedback submission
- [ ] Admin dashboard analytics
- [ ] Responsive design on mobile
- [ ] API error handling
- [ ] Security validations

---

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Failed

```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service (Windows)
net start MongoDB

# Start MongoDB service (Linux/Mac)
sudo systemctl start mongod
```

#### 2. Port Already in Use

```bash
# Find process using port 3002
netstat -ano | findstr :3002

# Kill the process (Windows)
taskkill /PID <PID> /F

# Kill the process (Linux/Mac)
kill -9 <PID>
```

#### 3. JWT Token Expired

```javascript
// Clear local storage and login again
localStorage.clear();
// Then re-login
```

#### 4. CORS Errors

Check your `.env` file and ensure `ALLOWED_ORIGINS` includes your frontend URL.

---

## 🔄 Version History

### Version 1.0.0 (Current)

- ✅ Complete library management system
- ✅ Member and admin authentication
- ✅ Book borrowing system
- ✅ Event management
- ✅ Feedback system
- ✅ Responsive design
- ✅ Complete algorithms documentation

### Upcoming Features

- [ ] SMS notifications ✅ **COMPLETED**
- [ ] Email integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] QR code for book tracking
- [ ] Payment gateway integration
- [ ] Multi-language support

---

## 👥 Contributing

আমরা contributions স্বাগত জানাই! এভাবে contribute করতে পারেন:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Use meaningful variable names
- Comment your code in English/Bangla
- Follow existing code structure
- Write tests for new features
- Update documentation

---

## 📝 Credits

### Development Team

- **Founder**: [Zillur Rahman Riyad](https://www.facebook.com/ZillurRahmanRiyad)
- **Developer**: [Tafsirul Talukder](https://www.facebook.com/profile.php?id=61554252797400)
- **Sponsored by**: [Craftly](https://craftlyapp.com)

### Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Helmet.js, bcryptjs, CORS
- **UI/UX**: Custom CSS with responsive design
- **Icons**: Font Awesome, Custom SVGs

### Libraries & Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^8.19.2",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "helmet": "^7.1.0",
  "cors": "^2.8.5",
  "express-rate-limit": "^6.11.2",
  "cookie-parser": "^1.4.7",
  "dotenv": "^17.2.2"
}
```

---

## 📞 Support & Contact

### Library Contact

- **Address**: Assim, Fulbaria, Mymensingh
- **Facebook**: [Jagroto Assim Library](https://www.facebook.com/people/জাগ্রত-আছিম-গ্রন্থাগার/pfbid0VQ52kkvcoxE2ksxQvYqHN1h4JTPE7jAqLppk7WZ3vgAcATm7SfVF9yUkbBdf8z4el/)

### Technical Support

For technical issues, please:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing issues on GitHub
3. Create a new issue with detailed description

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Jagroto Assim Library

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

আমরা কৃতজ্ঞ:

- Jagroto Assim Library এর সকল সদস্যদের প্রতি
- Craftly For Developers Programme
- All contributors and supporters
- Open source community

---

## 🌟 Star this Repository

যদি এই প্রজেক্ট আপনার কাজে আসে, তাহলে ⭐ star দিতে ভুলবেন না!

---

**Made with ❤️ in Bangladesh**

**জ্ঞানের আলোয় আলোকিত হোক প্রতিটি মন | Let knowledge illuminate every mind**

---

*Last Updated: November 2025*
*Version: 1.0.0*
