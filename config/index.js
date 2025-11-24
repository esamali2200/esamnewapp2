/**
 * Application Configuration
 * Centralizes all application settings and validates environment variables
 */

const path = require('path');

// Validate required environment variables
const requiredEnvVars = [
  'MONGODB_URI',
  'SESSION_SECRET',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD'
];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
});

const config = {
  // Environment
  env: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV !== 'production',

  // Server
  port: parseInt(process.env.PORT, 10) || 3000,
  host: process.env.HOST || 'localhost',

  // Database
  database: {
    uri: process.env.MONGODB_URI,
    options: {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }
  },

  // Session
  session: {
    secret: process.env.SESSION_SECRET,
    name: 'zliten.sid',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    }
  },

  // Security
  security: {
    rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
    rateLimitMax: 100, // Max requests per window
    loginRateLimitMax: 5, // Max login attempts per window
    bcryptRounds: 10,
    sessionTimeout: 15 * 60 * 1000, // 15 minutes inactivity
  },

  // Admin
  admin: {
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD,
  },

  // Paths
  paths: {
    views: path.join(__dirname, '..', 'views'),
    public: path.join(__dirname, '..', 'public'),
    logs: path.join(__dirname, '..', 'logs'),
  },

  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },

  // File Upload
  upload: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  },

  // Pagination
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },

  // Hospital Information
  hospital: {
    name: 'Zliten Medical Center',
    address: 'Zliten, Libya',
    phone: '+218 XX XXX XXXX',
    email: 'info@zlitenhospital.ly',
  }
};

// Validate configuration
if (config.isProduction) {
  if (!config.session.cookie.secure) {
    console.warn('⚠ Warning: Secure cookies should be enabled in production');
  }
}

module.exports = config;
