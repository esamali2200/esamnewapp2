const moment = require('moment');
const customer = require('../models/customerSchema');

exports.getHome = (req, res) => {
  customer.find()
    .then((result) => {
      // Calculate statistics
      const stats = {
        totalPatients: result.length,
        todayPatients: result.filter(p => moment(p.createdAt).isSame(moment(), 'day')).length,
        thisWeekPatients: result.filter(p => moment(p.createdAt).isSame(moment(), 'week')).length,
        thisMonthPatients: result.filter(p => moment(p.createdAt).isSame(moment(), 'month')).length,
      };

      // Department statistics
      const departmentStats = {};
      result.forEach(patient => {
        const dept = patient.Department || 'Unknown';
        departmentStats[dept] = (departmentStats[dept] || 0) + 1;
      });

      // Surgeon statistics (unique surgeons and their patient counts)
      const surgeonStats = {};
      result.forEach(patient => {
        const surgeon = patient.surgeon || 'Unknown';
        if (surgeon && surgeon !== 'Unknown') {
          surgeonStats[surgeon] = (surgeonStats[surgeon] || 0) + 1;
        }
      });

      // Assistant surgeons (collect all unique assistants)
      const assistants = new Set();
      result.forEach(patient => {
        if (patient.surgeonAssistent1) assistants.add(patient.surgeonAssistent1);
        if (patient.surgeonAssistent2) assistants.add(patient.surgeonAssistent2);
        if (patient.surgeonAssistent3) assistants.add(patient.surgeonAssistent3);
      });

      // Anesthesiologists (collect all unique)
      const anesthesiologists = new Set();
      result.forEach(patient => {
        if (patient.Anasthesiologist1) anesthesiologists.add(patient.Anasthesiologist1);
        if (patient.Anasthesiologist2) anesthesiologists.add(patient.Anasthesiologist2);
      });

      // Recent patients (last 5)
      const recentPatients = result
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

      // Gender distribution
      const genderStats = {};
      result.forEach(patient => {
        const gender = patient.gender || 'Unknown';
        genderStats[gender] = (genderStats[gender] || 0) + 1;
      });

      res.render('index', { 
        arr: result, 
        moment,
        stats,
        departmentStats,
        surgeonStats,
        assistants: Array.from(assistants),
        anesthesiologists: Array.from(anesthesiologists),
        recentPatients,
        genderStats,
        csrfToken: req.csrfToken()
      });
    })
    .catch((err) => {
      console.log(err);
      res.redirect('/');
    });
};



