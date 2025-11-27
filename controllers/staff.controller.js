const Staff = require('../models/staffSchema');

// Show add staff form
exports.getAddStaff = (req, res) => {
  res.render('addStaff', { 
    csrfToken: req.csrfToken()
  });
};

// Handle staff addition
exports.postAddStaff = async (req, res) => {
  try {
    const staffData = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      gender: req.body.gender,
      age: req.body.age,
      mobileNumber: req.body.mobileNumber,
      bloodType: req.body.bloodType,
      address: req.body.address,
      country: req.body.country,
      staffType: req.body.staffType,
      department: req.body.department,
      employeeId: req.body.employeeId,
      specialization: req.body.specialization,
      licenseNumber: req.body.licenseNumber,
      experience: req.body.experience,
      joiningDate: req.body.joiningDate,
      email: req.body.email,
      emergencyContactName: req.body.emergencyContactName,
      emergencyContactNumber: req.body.emergencyContactNumber,
      emergencyRelationship: req.body.emergencyRelationship,
      qualifications: req.body.qualifications,
      notes: req.body.notes
    };

    const newStaff = new Staff(staffData);
    await newStaff.save();

    res.redirect('/H?success=Staff member added successfully');
  } catch (error) {
    console.error('Error adding staff:', error);
    if (error.code === 11000) {
      // Duplicate employee ID
      res.render('addStaff', { 
        csrfToken: req.csrfToken(),
        error: 'Employee ID already exists. Please use a different ID.'
      });
    } else {
      res.render('addStaff', { 
        csrfToken: req.csrfToken(),
        error: 'Error adding staff member. Please try again.'
      });
    }
  }
};

// Get all staff (API endpoint)
exports.getAllStaffAPI = async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ success: false, error: 'Error fetching staff data' });
  }
};

// Get all staff page (View)
exports.getAllStaff = async (req, res) => {
  try {
    const moment = require('moment');
    const allStaff = await Staff.find().sort({ createdAt: -1 });
    
    // Get unique departments and staff types
    const departments = [...new Set(allStaff.map(s => s.department).filter(Boolean))].sort();
    const staffTypes = [...new Set(allStaff.map(s => s.staffType).filter(Boolean))].sort();
    
    // Get language context
    const currentLanguage = req.cookies.language || 'en';
    const isRTL = currentLanguage === 'ar';
    
    res.render('allStaff', {
      staffMembers: allStaff,
      departments,
      staffTypes,
      moment,
      csrfToken: req.csrfToken(),
      currentLanguage,
      isRTL
    });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.redirect('/H?error=Failed to load staff data');
  }
};

// Get staff by ID (API)
exports.getStaffByIdAPI = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({ success: false, error: 'Staff member not found' });
    }
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ success: false, error: 'Error fetching staff data' });
  }
};

// View staff details page
exports.viewStaff = async (req, res) => {
  try {
    const moment = require('moment');
    const staff = await Staff.findById(req.params.id);
    if (!staff) {
      return res.redirect('/staff/all?error=Staff member not found');
    }
    const currentLanguage = req.cookies.language || 'en';
    const isRTL = currentLanguage === 'ar';
    res.render('viewStaff', { 
      staff, 
      moment,
      csrfToken: req.csrfToken(),
      currentLanguage,
      isRTL
    });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.redirect('/staff/all?error=Error loading staff details');
  }
};

// Get edit staff page
exports.getEditStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) {
      return res.redirect('/staff/all?error=Staff member not found');
    }
    const currentLanguage = req.cookies.language || 'en';
    const isRTL = currentLanguage === 'ar';
    res.render('editStaff', { 
      staff,
      csrfToken: req.csrfToken(),
      currentLanguage,
      isRTL
    });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.redirect('/staff/all?error=Error loading staff details');
  }
};

// Update staff via form
exports.postEditStaff = async (req, res) => {
  try {
    const staffData = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      gender: req.body.gender,
      age: req.body.age,
      mobileNumber: req.body.mobileNumber,
      bloodType: req.body.bloodType,
      address: req.body.address,
      country: req.body.country,
      staffType: req.body.staffType,
      department: req.body.department,
      employeeId: req.body.employeeId,
      specialization: req.body.specialization,
      licenseNumber: req.body.licenseNumber,
      experience: req.body.experience,
      joiningDate: req.body.joiningDate,
      email: req.body.email,
      emergencyContactName: req.body.emergencyContactName,
      emergencyContactNumber: req.body.emergencyContactNumber,
      emergencyRelationship: req.body.emergencyRelationship,
      qualifications: req.body.qualifications,
      notes: req.body.notes,
      status: req.body.status
    };

    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      staffData,
      { new: true, runValidators: true }
    );

    if (!staff) {
      return res.redirect('/staff/all?error=Staff member not found');
    }

    res.redirect(`/staff/view/${staff._id}?success=Staff updated successfully`);
  } catch (error) {
    console.error('Error updating staff:', error);
    if (error.code === 11000) {
      res.redirect(`/staff/edit/${req.params.id}?error=Employee ID already exists`);
    } else {
      res.redirect(`/staff/edit/${req.params.id}?error=Error updating staff member`);
    }
  }
};

// Update staff
exports.updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!staff) {
      return res.status(404).json({ success: false, error: 'Staff member not found' });
    }
    res.json({ success: true, staff });
  } catch (error) {
    console.error('Error updating staff:', error);
    res.status(500).json({ success: false, error: 'Error updating staff data' });
  }
};

// Delete staff
exports.deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({ success: false, error: 'Staff member not found' });
    }
    res.json({ success: true, message: 'Staff member deleted successfully' });
  } catch (error) {
    console.error('Error deleting staff:', error);
    res.status(500).json({ success: false, error: 'Error deleting staff data' });
  }
};
