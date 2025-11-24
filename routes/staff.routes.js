const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staff.controller');
const isAuth = require('../middlewares/isAuth');

// Apply authentication middleware to all routes
router.use(isAuth);

// GET route to show add staff form
router.get('/add', staffController.getAddStaff);

// POST route to add staff
router.post('/add', staffController.postAddStaff);

// GET all staff page (View)
router.get('/all', staffController.getAllStaff);

// GET all staff API endpoint
router.get('/api/all', staffController.getAllStaffAPI);

// GET view staff details page
router.get('/view/:id', staffController.viewStaff);

// GET edit staff page
router.get('/edit/:id', staffController.getEditStaff);

// POST update staff
router.post('/edit/:id', staffController.postEditStaff);

// GET staff by ID (API)
router.get('/api/:id', staffController.getStaffByIdAPI);

// PUT update staff (API)
router.put('/:id', staffController.updateStaff);

// DELETE staff
router.delete('/:id', staffController.deleteStaff);

module.exports = router;
