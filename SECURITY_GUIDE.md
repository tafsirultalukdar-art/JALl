# 🔒 Security Configuration Guide

## Critical Security Steps (MUST DO)

### 1. Environment Variables
```bash
# Generate strong JWT secret (256-bit)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Update .env file with:
JWT_SECRET=your-generated-256-bit-key
SESSION_SECRET=your-generated-session-key
ADMIN_PASSWORD=YourStrongPassword@2025!
```

### 2. Database Security
```bash
# Create MongoDB user with limited permissions
use jagroto-library
db.createUser({
  user: "libraryUser",
  pwd: "strongPassword123!",
  roles: [{ role: "readWrite", db: "jagroto-library" }]
})
```

### 3. Production Deployment
```bash
# Set environment
NODE_ENV=production

# Use HTTPS only
ALLOWED_ORIGINS=https://yourdomain.com

# Enable all security headers
```

## Security Features Implemented

### ✅ Authentication & Authorization
- JWT tokens with expiration
- Password hashing with bcrypt (salt rounds: 10)
- Role-based access control
- Session management

### ✅ Input Validation & Sanitization
- XSS protection with validator.escape()
- SQL injection prevention
- Phone number validation (BD format)
- Email validation
- Password strength requirements

### ✅ Rate Limiting
- Login attempts: 5 per 15 minutes
- API calls: 100 per 15 minutes
- Per-IP tracking

### ✅ Security Headers
- Helmet.js implementation
- Content Security Policy (CSP)
- HSTS in production
- X-Frame-Options
- X-Content-Type-Options

### ✅ CORS Configuration
- Whitelist specific origins
- Credentials support
- Preflight handling

### ✅ Error Handling
- No sensitive data in error messages
- Centralized error logging
- Graceful degradation

## Security Checklist

### Before Production:
- [ ] Change default admin credentials
- [ ] Generate strong JWT secrets
- [ ] Configure HTTPS
- [ ] Set up MongoDB authentication
- [ ] Enable all security headers
- [ ] Configure proper CORS origins
- [ ] Set up monitoring and logging
- [ ] Regular security updates
- [ ] Backup strategy

### Regular Maintenance:
- [ ] Update dependencies monthly
- [ ] Review access logs
- [ ] Monitor failed login attempts
- [ ] Check for security vulnerabilities
- [ ] Rotate JWT secrets quarterly

## Common Vulnerabilities Fixed

1. **Hardcoded Credentials** ❌ → Environment variables ✅
2. **Weak Passwords** ❌ → Strong validation ✅
3. **XSS Attacks** ❌ → Input sanitization ✅
4. **CSRF Attacks** ❌ → Token validation ✅
5. **Information Disclosure** ❌ → Error handling ✅
6. **Brute Force** ❌ → Rate limiting ✅

## Emergency Response

If security breach suspected:
1. Immediately rotate JWT secrets
2. Force logout all users
3. Check access logs
4. Update passwords
5. Review recent changes
6. Contact security team

## Contact
For security issues: security@jagrotolibrary.com