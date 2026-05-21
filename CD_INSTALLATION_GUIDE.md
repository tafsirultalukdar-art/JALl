# 💿 CD/DVD Installation & Usage Guide
## সিডি/ডিভিডি থেকে ওয়েবসাইট চালানোর সম্পূর্ণ গাইড

---

## 📋 Overview | সংক্ষিপ্ত বিবরণ

এই গাইড অনুসরণ করে আপনি Jagroto Assim Library website টি CD/DVD তে save করে যেকোনো computer এ run করতে পারবেন।

---

## 🎯 Two Methods | দুটি পদ্ধতি

### Method 1: Static Files Only (Recommended for CD)
**শুধুমাত্র HTML files - Database ছাড়া**

### Method 2: Complete Application with Portable Server
**সম্পূর্ণ application - Database সহ**

---

## 📦 Method 1: Static Files (Simple)

### Step 1: Files to Include on CD

এই files গুলো CD তে copy করুন:

```
CD_Root/
├── index.html                  ← Homepage
├── algorithms.html             ← Algorithms documentation
├── css/                        ← All CSS files (27 files)
├── js/                         ← All JS files (36 files)
├── images/                     ← All images
├── pages/                      ← All HTML pages (11 files)
├── admin/                      ← Admin interface
├── README.md                   ← Documentation
├── ALGORITHMS_DOCUMENTATION.md
├── PROJECT_SUMMARY.md
├── START.bat                   ← Auto-start script
└── autorun.inf                 ← CD autorun file
```

### Step 2: Create START.bat File

এই file টি CD এর root এ রাখুন:

```batch
@echo off
echo ================================================
echo   Jagroto Assim Library Management System
echo   জাগ্রত আছিম লাইব্রেরি ম্যানেজমেন্ট সিস্টেম
echo ================================================
echo.
echo Opening website...
echo ওয়েবসাইট খোলা হচ্ছে...
echo.

REM Get the CD drive letter
set CDPATH=%~dp0

REM Open index.html in default browser
start "" "%CDPATH%index.html"

echo.
echo Website opened in your default browser.
echo ওয়েবসাইট আপনার ডিফল্ট ব্রাউজারে খোলা হয়েছে।
echo.
echo Press any key to exit...
echo বন্ধ করতে যেকোনো key চাপুন...
pause >nul
```

### Step 3: Create autorun.inf (Optional)

CD autorun এর জন্য:

```ini
[autorun]
open=START.bat
icon=images\jagroto.jpeg
label=Jagroto Assim Library
action=Open Jagroto Assim Library Website
```

### Step 4: Burn to CD

1. সব files একসাথে select করুন
2. Right-click → Send to → DVD/CD Drive
3. অথবা CD burning software ব্যবহার করুন (ImgBurn, CDBurnerXP)

### Limitations of Method 1:
- ❌ No database (MongoDB not included)
- ❌ No dynamic data loading
- ✅ Static pages work perfectly
- ✅ Documentation accessible
- ✅ Algorithms guide works

---

## 🚀 Method 2: Complete Application (Advanced)

### Prerequisites | প্রয়োজনীয় জিনিস:

1. **Portable Node.js** (node-portable)
2. **Portable MongoDB** (mongodb-portable)
3. Complete website files

### Step 1: Download Portable Software

#### Portable Node.js:
```
Download from: https://nodejs.org/en/download/
Select: Windows Binary (.zip)
Extract to: CD_Root/runtime/nodejs/
```

#### Portable MongoDB:
```
Download from: https://www.mongodb.com/try/download/community
Select: ZIP file
Extract to: CD_Root/runtime/mongodb/
```

### Step 2: CD Structure

```
CD_Root/
├── website/                    ← Complete website files
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── pages/
│   ├── admin/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.cd
│
├── runtime/                    ← Portable software
│   ├── nodejs/
│   │   ├── node.exe
│   │   └── npm.cmd
│   └── mongodb/
│       ├── bin/
│       │   └── mongod.exe
│       └── data/               ← Database folder
│
├── START_SERVER.bat            ← Main start script
├── STOP_SERVER.bat             ← Stop script
├── autorun.inf
└── README.txt
```

### Step 3: Create START_SERVER.bat

```batch
@echo off
title Jagroto Assim Library Server
color 0A

echo ================================================
echo   Jagroto Assim Library Management System
echo   জাগ্রত আছিম লাইব্রেরি ম্যানেজমেন্ট সিস্টেম
echo ================================================
echo.

REM Get CD drive path
set CDPATH=%~dp0
set NODEJS=%CDPATH%runtime\nodejs
set MONGODB=%CDPATH%runtime\mongodb
set WEBSITE=%CDPATH%website

echo [1/4] Checking Node.js...
if not exist "%NODEJS%\node.exe" (
    echo ERROR: Node.js not found!
    pause
    exit
)
echo ✓ Node.js found

echo.
echo [2/4] Starting MongoDB...
start "MongoDB" /MIN "%MONGODB%\bin\mongod.exe" --dbpath "%MONGODB%\data" --port 27017
timeout /t 3 /nobreak >nul
echo ✓ MongoDB started

echo.
echo [3/4] Installing dependencies...
cd /d "%WEBSITE%"
if not exist "node_modules" (
    "%NODEJS%\node.exe" "%NODEJS%\node_modules\npm\bin\npm-cli.js" install
)
echo ✓ Dependencies ready

echo.
echo [4/4] Starting web server...
echo.
echo ================================================
echo   Server starting on http://localhost:3002
echo   সার্ভার চালু হচ্ছে: http://localhost:3002
echo ================================================
echo.
echo Opening browser in 3 seconds...
echo 3 সেকেন্ডে ব্রাউজার খুলবে...
timeout /t 3 /nobreak >nul

start http://localhost:3002

"%NODEJS%\node.exe" server.js

pause
```

### Step 4: Create STOP_SERVER.bat

```batch
@echo off
echo Stopping Jagroto Assim Library Server...
echo সার্ভার বন্ধ করা হচ্ছে...

taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM mongod.exe >nul 2>&1

echo.
echo Server stopped successfully.
echo সার্ভার সফলভাবে বন্ধ হয়েছে।
echo.
pause
```

### Step 5: Create .env.cd File

`website/.env.cd` file:

```env
# CD/DVD Configuration
MONGODB_URI=mongodb://localhost:27017/jagroto-library
PORT=3002
NODE_ENV=production
JWT_SECRET=jagroto-assim-library-cd-secret-2025
SESSION_EXPIRY=7d
ALLOWED_ORIGINS=http://localhost:3002
```

### Step 6: Modify package.json

Add CD-specific script:

```json
{
  "scripts": {
    "start": "node server.js",
    "cd": "node server.js"
  }
}
```

---

## 📀 Burning to CD/DVD

### Using Windows (Built-in):

1. Insert blank CD/DVD
2. Open File Explorer
3. Copy all files to CD drive
4. Click "Burn to disc"
5. Follow wizard

### Using ImgBurn (Recommended):

1. Download ImgBurn: https://www.imgburn.com
2. Select "Create image file from files/folders"
3. Add your folder
4. Click "Build"
5. Burn the ISO to CD

### Using CDBurnerXP:

1. Download: https://cdburnerxp.se
2. Select "Data Disc"
3. Add files
4. Burn

---

## 🎮 How to Use | কিভাবে ব্যবহার করবেন

### Method 1 (Static):
1. CD insert করুন
2. `START.bat` double-click করুন
3. Browser এ website খুলবে
4. Documentation এবং static pages browse করুন

### Method 2 (Full Application):
1. CD insert করুন
2. `START_SERVER.bat` double-click করুন
3. Wait 10-15 seconds for server to start
4. Browser automatically open হবে
5. Full functionality সহ site use করুন
6. শেষে `STOP_SERVER.bat` চালান

---

## 🔧 Troubleshooting | সমস্যা সমাধান

### Problem 1: Autorun Not Working
**Solution:**
- Windows security settings autorun disable করে রাখতে পারে
- Manually `START.bat` বা `START_SERVER.bat` run করুন

### Problem 2: Port Already in Use
**Solution:**
```batch
# In START_SERVER.bat, change port:
set PORT=3003
# Or use netstat to find free port:
netstat -ano | findstr :3002
```

### Problem 3: MongoDB Not Starting
**Solution:**
- Check if port 27017 is free
- Ensure `runtime/mongodb/data` folder exists
- Check antivirus is not blocking

### Problem 4: Node Modules Missing
**Solution:**
```batch
cd website
..\runtime\nodejs\node.exe ..\runtime\nodejs\npm install
```

### Problem 5: Browser Not Opening
**Solution:**
- Manually open: http://localhost:3002
- Check if firewall is blocking

---

## 📊 CD Size Requirements

### Method 1 (Static):
- Size: ~50 MB
- CD: 700 MB ✅ (plenty of space)
- DVD: 4.7 GB ✅

### Method 2 (Full):
- Website: ~50 MB
- Node.js Portable: ~50 MB
- MongoDB Portable: ~300 MB
- **Total: ~400 MB**
- CD: 700 MB ✅
- DVD: 4.7 GB ✅

---

## 🎯 Best Practices

### For Distribution:
1. ✅ Test on multiple computers
2. ✅ Include README.txt with instructions
3. ✅ Add contact information
4. ✅ Include screenshots
5. ✅ Label CD properly

### For Performance:
1. ✅ Use DVD for Method 2 (faster read speed)
2. ✅ Compress large images
3. ✅ Minimize JavaScript files
4. ✅ Use CD-RW for testing

### For Compatibility:
1. ✅ Test on Windows 7, 10, 11
2. ✅ Include both 32-bit and 64-bit Node.js
3. ✅ Provide manual instructions
4. ✅ Include portable browser (optional)

---

## 📝 Sample README.txt for CD

```
================================================
  Jagroto Assim Library Management System
  জাগ্রত আছিম লাইব্রেরি ম্যানেজমেন্ট সিস্টেম
================================================

🚀 Quick Start:
1. Double-click START.bat (or START_SERVER.bat)
2. Wait for browser to open
3. Enjoy!

📚 Contents:
- Complete library management system
- Books catalog
- Event management
- Member registration
- Admin panel
- Complete documentation

💻 System Requirements:
- Windows 7/10/11
- 2GB RAM minimum
- 500MB free space (for temp files)
- Modern web browser

📞 Support:
- Developer: Tafsirul Talukder
- Facebook: [Link]
- Library: Jagroto Assim Library, Assim, Fulbaria

📄 License:
- MIT License
- Free to use and modify

Version: 1.0.0
Date: November 2025
```

---

## 🎨 Optional: Create CD Label

### Design Elements:
- Library logo (images/jagroto.jpeg)
- Text: "Jagroto Assim Library"
- Subtitle: "জ্ঞানের আলোয় আলোকিত"
- Website info
- Version number

### Tools:
- **LightScribe** (if your drive supports it)
- **CD Label Designer**
- **Photoshop/GIMP**

---

## ✅ Final Checklist

Before burning:

- [ ] All files included
- [ ] START.bat tested
- [ ] Autorun.inf created
- [ ] README.txt included
- [ ] Documentation accessible
- [ ] No sensitive data (passwords, etc.)
- [ ] Paths are relative (not absolute)
- [ ] Tested on clean Windows installation
- [ ] CD labeled properly
- [ ] Backup copy made

---

## 🎓 Additional Tips

### For Schools/Libraries:
1. Create multiple copies
2. Add educational materials
3. Include video tutorials (if space permits)
4. Add Bengali language documentation

### For Archive:
1. Use DVD-R (more reliable)
2. Store in cool, dry place
3. Make backup ISO file
4. Test annually

### For Professional Use:
1. Use professional CD printing service
2. Add barcode
3. Include certificate of authenticity
4. Provide support contact

---

**Created by:** AI Assistant for Jagroto Assim Library
**Developer:** Tafsirul Talukder
**Version:** 1.0.0
**Last Updated:** November 2025

---

**জ্ঞানের আলোয় আলোকিত হোক প্রতিটি মন**
**Let knowledge illuminate every mind**
