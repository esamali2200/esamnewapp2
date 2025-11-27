require('dotenv').config();
const express = require('express');
const app = express();
const config = require('./config');
const connectDB = require('./config/database');
const mongoose = require('mongoose');
const path = require("path");
const livereload = require("livereload");
const connectLivereload = require("connect-livereload");
const moment = require('moment'); 
const methodOverride = require('method-override');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const csrf = require('csurf');
const cookieParser = require('cookie-parser');
const i18n = require('./config/i18n');
const authRoutes = require('./routes/auth.routes');
const patientsRoutes = require('./routes/patients.routes');
const staffRoutes = require('./routes/staff.routes');

// تعريف مخزن الجلسات
const store = new MongoDBStore({
  uri: config.database.uri,
  collection: 'sessions'
});

// معالجة أخطاء مخزن الجلسات
store.on('error', function(error) {
  console.log('Session Store Error:', error);
});

// Middleware لمنع التخزين المؤقت
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Middleware الأساسي
app.use(methodOverride('_method'));
app.use(cookieParser());
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(helmet({
  crossOriginEmbedderPolicy: false
}));

// Content Security Policy مخصصة في التطوير للسماح بالسكريبتات الداخلية و live-reload
if (config.isDevelopment) {
  app.use(helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'http://localhost:35729'],
      scriptSrcAttr: ["'unsafe-inline'"],
      connectSrc: ["'self'", 'ws://localhost:35729', 'http://localhost:35729'],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:'],
      objectSrc: ["'none'"]
    }
  }));
}

// تعديل إعدادات الجلسة
app.use(session({
  secret: config.session.secret,
  name: config.session.name,
  resave: config.session.resave,
  saveUninitialized: config.session.saveUninitialized,
  store: store,
  cookie: config.session.cookie
}));

// i18n Middleware
app.use(i18n.init);

// Language switcher middleware
app.use((req, res, next) => {
  // Get language from query, cookie, or session
  const lang = req.query.lang || req.cookies.language || req.session.language || 'en';
  
  // Set language in session and cookie
  req.session.language = lang;
  res.cookie('language', lang, { maxAge: 365 * 24 * 60 * 60 * 1000 }); // 1 year
  
  // Set locale for i18n
  i18n.setLocale(req, lang);
  res.locals.__ = res.__;
  res.locals.currentLanguage = lang;
  res.locals.isRTL = (lang === 'ar');
  
  next();
});

// CSRF protection
const csrfProtection = csrf();
app.use(csrfProtection);

// Inject csrf token to all templates
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
});
// Rate limit لمسار تسجيل الدخول للحد من محاولات التخمين
const loginLimiter = rateLimit({
  windowMs: config.security.rateLimitWindowMs,
  max: config.security.loginRateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many login attempts, please try again later.'
});


// إضافة middleware لحماية إضافية
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// middleware للتحقق من نشاط المستخدم
const checkUserActivity = (req, res, next) => {
  if (req.session && req.session.user) {
    const now = new Date();
    const lastActive = new Date(req.session.user.lastActive);
    const inactiveTime = now - lastActive;
    
    // إذا كان المستخدم غير نشط لمدة 15 دقيقة
    if (inactiveTime > config.security.sessionTimeout) {
      return req.session.destroy(err => {
        if (err) console.log(err);
        return res.redirect('/?message=session_expired');
      });
    } else {
      req.session.user.lastActive = now;
    }
  }
  next();
};

// استخدام middleware
app.use(checkUserActivity);

// Middleware للتحقق من تسجيل الدخول
const isAuth = (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect('/');
  }
  next();
};

// Live reload setup
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

// اتصال قاعدة البيانات
connectDB().then(() => {
  app.listen(config.port, () => {
    console.log(`✓ Server running at http://localhost:${config.port}`);
    console.log(`✓ Environment: ${config.env}`);
    console.log(`✓ Hospital: ${config.hospital.name}`);
  });
}).catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Import customer model
const customer = require("./models/customerSchema");

// مسار التحقق من حالة تسجيل الدخول
app.get('/check-auth', (req, res) => {
  if (req.session.isLoggedIn) {
    res.status(200).send('Authenticated');
  } else {
    res.status(401).send('Not authenticated');
  }
});

// المسارات
app.use('/', authRoutes);
app.use('/', patientsRoutes);
app.use('/staff', staffRoutes);

// Project Documentation Route (hidden, no button needed)
app.get('/project-documentation', (req, res) => {
  res.render('projectDocs');
});

// Thesis Route (hidden, for presentation)
app.get('/thesis', (req, res) => {
  res.render('thesis');
});

app.get("/user/add.html", isAuth, async (req, res) => {
  try {
    const Staff = require('./models/staffSchema');
    const allStaff = await Staff.find({ status: 'Active' }).select('firstName lastName staffType department specialization').sort('lastName');
    
    // Categorize staff by type and role
    const surgeons = allStaff.filter(s => s.staffType === 'Doctor' && (s.specialization?.toLowerCase().includes('surgeon') || s.department === 'General Surgery' || s.department === 'Cardiology' || s.department === 'Neurology' || s.department === 'Orthopedics'));
    const assistants = allStaff.filter(s => s.staffType === 'Doctor' && s.specialization?.toLowerCase().includes('assistant'));
    const residents = allStaff.filter(s => s.staffType === 'Doctor' && (s.specialization?.toLowerCase().includes('resident') || s.specialization?.toLowerCase().includes('fellow')));
    const anesthesiologists = allStaff.filter(s => s.department === 'Anesthesiology' && s.staffType === 'Doctor');
    const nurses = allStaff.filter(s => s.staffType === 'Nurse');
    const technicians = allStaff.filter(s => s.staffType === 'Technician');
    const allDoctors = allStaff.filter(s => s.staffType === 'Doctor');
    
    res.render("user/add", {
      csrfToken: req.csrfToken(),
      surgeons,
      assistants,
      residents,
      anesthesiologists,
      nurses,
      technicians,
      allStaff,
      allDoctors
    });
  } catch (err) {
    console.error('Error fetching staff:', err);
    res.render("user/add", {
      csrfToken: req.csrfToken(),
      surgeons: [],
      assistants: [],
      residents: [],
      anesthesiologists: [],
      nurses: [],
      technicians: [],
      allStaff: [],
      allDoctors: []
    });
  }
});

app.get("/edit/:id", isAuth, (req, res) => {
  customer.findById(req.params.id)
    .then((result) => {
      const currentLanguage = req.cookies.language || 'en';
      const isRTL = currentLanguage === 'ar';
      res.render("user/edit", { 
        obj: result,
        csrfToken: req.csrfToken(),
        currentLanguage,
        isRTL
      });
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

app.get("/user/:id", isAuth, (req, res) => {
  customer.findById(req.params.id)
    .then((result) => {
      const currentLanguage = req.cookies.language || 'en';
      const isRTL = currentLanguage === 'ar';
      res.render("user/view", { 
        obj: result, 
        moment: moment,
        csrfToken: req.csrfToken(),
        currentLanguage,
        isRTL
      });
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

app.post("/user/add/html", isAuth, (req, res) => {
  customer.create(req.body)
    .then(() => {
      res.redirect("/H");
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

app.post("/search", isAuth, (req, res) => {
  customer.find({
    $or: [
      { FirstName: req.body.searchText },
      { lastName: req.body.searchText }
    ]
  }).then((result) => {
    res.render("user/search", { arr: result });
  }).catch((err) => {
    console.log(err);
    res.redirect('/');
  });
});

app.post("/fill", isAuth, (req, res) => {
  const departmentFilter = req.body.Department;
  let query = {};
  if (departmentFilter) {
    query.Department = departmentFilter;
  }
  customer.find(query)
    .then((result) => {
      res.render("user/fill", { arr: result });
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

app.put("/edit/:id", isAuth, (req, res) => {
  customer.updateOne({ _id: req.params.id }, req.body)
    .then(() => {
      res.redirect(`/user/${req.params.id}`);
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

app.delete("/delete/:id", isAuth, (req, res) => {
  customer.deleteOne({ _id: req.params.id })
    .then(() => {
      res.redirect("/H");
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
});

