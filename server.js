// server.js

// --- Imports (সব require স্টেটমেন্ট ফাইলের একেবারে উপরে থাকবে) ---
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');

// --- Route Imports ---
const authRoutes = require('./routes/authRoutes');
const memberAuthRoutes = require('./routes/memberAuthRoutes');
const adminRoutes = require('./routes/adminRoutes');
const adminMemberRoutes = require('./routes/adminMemberRoutes');
const adminsRoutes = require('./routes/admins'); // Admin management routes
const memberRoutes = require('./routes/memberRoutes');
const contentRoutes = require('./routes/contentRoutes');
const eventRoutes = require('./routes/eventRoutes');
const feedbackRoutes = require('./routes/complainRoutes'); // Will rename file later
const bookRoutes = require('./routes/bookRoutes'); // Main book routes
const applicationRoutes = require('./routes/applicationRoutes.js');
const publicRoutes = require('./routes/publicRoutes');
const testRoutes = require('./routes/testRoutes'); // Test routes for SMS
const { globalErrorHandler, notFoundHandler } = require('./middleware/errorHandler');

// --- Initializations ---
dotenv.config();
const app = express();
// Trust proxy only in production behind a single reverse proxy
app.set('trust proxy', process.env.NODE_ENV === 'production' ? 1 : false);

// --- Middleware ---
app.use(express.json({ limit: '10mb' })); // JSON body parser with limit
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Form data parser with limit
app.use(cookieParser()); // Cookie parser

// CSRF Protection Middleware (Relaxed for development)
app.use((req, res, next) => {
    // Skip CSRF check for GET requests and static files
    if (req.method === 'GET' || req.path.startsWith('/css') || req.path.startsWith('/js') || req.path.startsWith('/images') || req.path.startsWith('/uploads') || req.path.startsWith('/pages') || req.path.startsWith('/admin') || req.path.startsWith('/api/admin/members/direct-create')) {
        return next();
    }
    
    // Only enforce CSRF in production
    if (process.env.NODE_ENV === 'production') {
        const csrfHeader = req.get('X-Requested-With');
        if (csrfHeader !== 'XMLHttpRequest') {
            return res.status(403).json({ error: 'CSRF token missing or invalid' });
        }
    }
    
    next();
});

// Security & CORS
const allowedOriginsEnv = process.env.ALLOWED_ORIGINS || '';
const allowedOrigins = allowedOriginsEnv
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);
const defaultAllowed = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:3002',
  'http://127.0.0.1:3002'
];
const originAllowlist = allowedOrigins.length ? allowedOrigins : defaultAllowed;

// Enhanced helmet configuration for production
if (process.env.NODE_ENV === 'production') {
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: true
      }
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    }
  }));
} else {
  // Minimal security for development
  app.use(helmet({
    contentSecurityPolicy: false,
    hsts: false
  }));
}
// Enhanced CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin && process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    
    // Check if origin is in allowlist
    if (originAllowlist.includes(origin)) {
      return callback(null, true);
    }
    
    // Log blocked requests for monitoring
    console.warn(`CORS blocked request from origin: ${origin}`);
    return callback(new Error(`CORS policy: Origin ${origin} is not allowed`), false);
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['X-Total-Count']
}));

// Rate limiting for API endpoints
const rateLimit = require('express-rate-limit');
const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000; // default 15 minutes
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100; // default 100 requests

const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: RATE_LIMIT_MAX_REQUESTS,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});

// Apply rate limiting to API routes
app.use('/api/', apiLimiter);

// --- API Routes ---
app.use('/api/admin', authRoutes);
app.use('/api/auth', memberAuthRoutes);
app.use('/api/admin-data', adminRoutes);
app.use('/api/admin/members', adminMemberRoutes);
app.use('/api/admin/admins', adminsRoutes); // Admin management routes
app.use('/api/members', memberRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/feedbacks', feedbackRoutes);
app.use('/api/complains', feedbackRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/application', applicationRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/test', testRoutes); // Test routes for SMS and other features

// --- Static File Serving (Secured) ---
// Serve only specific directories to avoid source code exposure
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/pages', express.static(path.join(__dirname, 'pages')));
app.use('/admin', express.static(path.join(__dirname, 'admin')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve index.html at root and explicit /index.html path
app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve test files
app.get('/simple-admin-test.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'simple-admin-test.html'));
});

app.get('/test-admin-api.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'test-admin-api.html'));
});

app.get('/test-sms.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'test-sms.html'));
});

// --- Error Handling Middleware (Must be last) ---
app.use(notFoundHandler);
app.use(globalErrorHandler);

// --- Server & Database Connection ---
const PORT = process.env.PORT || 3002;

// Enhanced error handling
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});

// Start server with proper error handling
const server = app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    console.log(`🔄 Attempting to connect to database...`);
    
    // Try to connect to MongoDB with better error handling
    mongoose.connect(process.env.MONGODB_URI, { 
        family: 4,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000
    })
        .then(() => {
            console.log(`✅ Database connected successfully!`);
        })
        .catch(err => {
            console.error("❌ Database connection error:", err.message);
            console.log("⚠️  Server is running without database connection.");
            console.log("💡 Please check your MONGODB_URI in .env file");
        });
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    server.close(() => {
        mongoose.connection.close(false, () => {
            console.log('Server and database connection closed');
            process.exit(0);
        });
    });
});

    
module.exports = app;

// server.js