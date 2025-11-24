require('dotenv').config();
const mongoose = require('mongoose');
const customer = require('./models/customerSchema');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    return seedDatabase();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

async function seedDatabase() {
  try {
    // Clear existing data
    await customer.deleteMany({});
    console.log('Cleared existing patient data');

    // Sample fake data
    const fakePatients = [
      // Cardiology Department
      {
        FirstName: 'Ahmed', lastName: 'Hassan', age: 45, gender: 'Male', bloodType: 'A+',
        diagnosis: 'Coronary Artery Disease', fileNU: 'C001',
        Department: 'Cardiology', surgeon: 'Dr. Omar Khalil',
        surgeonAssistent1: 'Dr. Sara Ahmed', surgeonAssistent2: 'Dr. Fatima Ali',
        operationType: 'Angioplasty', Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-15')
      },
      {
        FirstName: 'Fatima', lastName: 'Ibrahim', age: 52, gender: 'Female', bloodType: 'B+',
        diagnosis: 'Heart Valve Disease', fileNU: 'C002',
        Department: 'Cardiology', surgeon: 'Dr. Omar Khalil',
        surgeonAssistent1: 'Dr. Layla Hassan', operationType: 'Valve Replacement',
        Anasthesiologist1: 'Dr. Youssef Mansour', Anasthesiologist2: 'Dr. Nadia Salem',
        createdAt: new Date('2024-11-18')
      },
      {
        FirstName: 'Mohammed', lastName: 'Salem', age: 38, gender: 'Male', bloodType: 'O+',
        diagnosis: 'Arrhythmia', fileNU: 'C003',
        Department: 'Cardiology', surgeon: 'Dr. Amira Farid',
        surgeonAssistent1: 'Dr. Sara Ahmed', operationType: 'Pacemaker Implant',
        Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-20')
      },

      // Orthopedics Department
      {
        FirstName: 'Layla', lastName: 'Mansour', age: 28, gender: 'Female', bloodType: 'A-',
        diagnosis: 'ACL Tear', fileNU: 'O001',
        Department: 'Orthopedics', surgeon: 'Dr. Khalid Nour',
        surgeonAssistent1: 'Dr. Hossam Fathy', surgeonAssistent2: 'Dr. Rania Amin',
        operationType: 'ACL Reconstruction', Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-10')
      },
      {
        FirstName: 'Karim', lastName: 'Youssef', age: 55, gender: 'Male', bloodType: 'AB+',
        diagnosis: 'Hip Fracture', fileNU: 'O002',
        Department: 'Orthopedics', surgeon: 'Dr. Khalid Nour',
        surgeonAssistent1: 'Dr. Hossam Fathy', operationType: 'Hip Replacement',
        Anasthesiologist1: 'Dr. Karim Zaki', Anasthesiologist2: 'Dr. Nadia Salem',
        createdAt: new Date('2024-11-16')
      },
      {
        FirstName: 'Nadia', lastName: 'Ali', age: 41, gender: 'Female', bloodType: 'O-',
        diagnosis: 'Spinal Stenosis', fileNU: 'O003',
        Department: 'Orthopedics', surgeon: 'Dr. Mahmoud Essam',
        surgeonAssistent1: 'Dr. Rania Amin', surgeonAssistent2: 'Dr. Hossam Fathy',
        operationType: 'Spinal Decompression', Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-19')
      },
      {
        FirstName: 'Omar', lastName: 'Kamal', age: 34, gender: 'Male', bloodType: 'B-',
        diagnosis: 'Knee Osteoarthritis', fileNU: 'O004',
        Department: 'Orthopedics', surgeon: 'Dr. Khalid Nour',
        surgeonAssistent1: 'Dr. Hossam Fathy', operationType: 'Knee Arthroscopy',
        Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-21')
      },

      // Neurology Department
      {
        FirstName: 'Sara', lastName: 'Adel', age: 47, gender: 'Female', bloodType: 'A+',
        diagnosis: 'Brain Aneurysm', fileNU: 'N001',
        Department: 'Neurology', surgeon: 'Dr. Hassan Mahfouz',
        surgeonAssistent1: 'Dr. Layla Hassan', surgeonAssistent2: 'Dr. Sara Ahmed',
        operationType: 'Endovascular Coiling', Anasthesiologist1: 'Dr. Youssef Mansour',
        Anasthesiologist2: 'Dr. Nadia Salem',
        createdAt: new Date('2024-11-12')
      },
      {
        FirstName: 'Youssef', lastName: 'Fathy', age: 62, gender: 'Male', bloodType: 'O+',
        diagnosis: 'Parkinsons Disease', fileNU: 'N002',
        Department: 'Neurology', surgeon: 'Dr. Hassan Mahfouz',
        surgeonAssistent1: 'Dr. Fatima Ali', operationType: 'Deep Brain Stimulation',
        Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-14')
      },

      // General Surgery Department
      {
        FirstName: 'Rania', lastName: 'Hamdi', age: 36, gender: 'Female', bloodType: 'B+',
        diagnosis: 'Gallstones', fileNU: 'G001',
        Department: 'General Surgery', surgeon: 'Dr. Tarek Samir',
        surgeonAssistent1: 'Dr. Rania Amin', operationType: 'Cholecystectomy',
        Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-11')
      },
      {
        FirstName: 'Ibrahim', lastName: 'Nasser', age: 50, gender: 'Male', bloodType: 'AB-',
        diagnosis: 'Hernia', fileNU: 'G002',
        Department: 'General Surgery', surgeon: 'Dr. Tarek Samir',
        surgeonAssistent1: 'Dr. Hossam Fathy', surgeonAssistent2: 'Dr. Sara Ahmed',
        operationType: 'Hernia Repair', Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-17')
      },
      {
        FirstName: 'Amira', lastName: 'Zaki', age: 29, gender: 'Female', bloodType: 'O+',
        diagnosis: 'Appendicitis', fileNU: 'G003',
        Department: 'General Surgery', surgeon: 'Dr. Sameh Fahmy',
        surgeonAssistent1: 'Dr. Fatima Ali', operationType: 'Appendectomy',
        Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-21')
      },

      // Oncology Department
      {
        FirstName: 'Hossam', lastName: 'Gamal', age: 58, gender: 'Male', bloodType: 'A+',
        diagnosis: 'Colon Cancer', fileNU: 'ON001',
        Department: 'Oncology', surgeon: 'Dr. Mona Saeed',
        surgeonAssistent1: 'Dr. Layla Hassan', surgeonAssistent2: 'Dr. Sara Ahmed',
        operationType: 'Colectomy', Anasthesiologist1: 'Dr. Youssef Mansour',
        Anasthesiologist2: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-13')
      },
      {
        FirstName: 'Mariam', lastName: 'Fouad', age: 44, gender: 'Female', bloodType: 'B+',
        diagnosis: 'Breast Cancer', fileNU: 'ON002',
        Department: 'Oncology', surgeon: 'Dr. Mona Saeed',
        surgeonAssistent1: 'Dr. Rania Amin', surgeonAssistent2: 'Dr. Fatima Ali',
        operationType: 'Mastectomy', Anasthesiologist1: 'Dr. Nadia Salem',
        createdAt: new Date('2024-11-19')
      },

      // Pediatrics Department
      {
        FirstName: 'Ali', lastName: 'Ahmed', age: 8, gender: 'Male', bloodType: 'O+',
        diagnosis: 'Tonsillitis', fileNU: 'P001',
        Department: 'Pediatrics', surgeon: 'Dr. Dina Shawky',
        surgeonAssistent1: 'Dr. Sara Ahmed', operationType: 'Tonsillectomy',
        Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date('2024-11-15')
      },
      {
        FirstName: 'Yasmin', lastName: 'Khaled', age: 12, gender: 'Female', bloodType: 'A+',
        diagnosis: 'Appendicitis', fileNU: 'P002',
        Department: 'Pediatrics', surgeon: 'Dr. Dina Shawky',
        surgeonAssistent1: 'Dr. Fatima Ali', operationType: 'Laparoscopic Appendectomy',
        Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date('2024-11-20')
      },

      // Recent patients (today)
      {
        FirstName: 'Khalid', lastName: 'Mostafa', age: 39, gender: 'Male', bloodType: 'AB+',
        diagnosis: 'Kidney Stones', fileNU: 'U001',
        Department: 'Urology', surgeon: 'Dr. Ahmed Refaat',
        surgeonAssistent1: 'Dr. Hossam Fathy', operationType: 'Lithotripsy',
        Anasthesiologist1: 'Dr. Youssef Mansour',
        createdAt: new Date()
      },
      {
        FirstName: 'Mona', lastName: 'Sayed', age: 31, gender: 'Female', bloodType: 'O-',
        diagnosis: 'Ovarian Cyst', fileNU: 'GYN001',
        Department: 'Gynecology', surgeon: 'Dr. Noha Ezzat',
        surgeonAssistent1: 'Dr. Layla Hassan', surgeonAssistent2: 'Dr. Rania Amin',
        operationType: 'Laparoscopic Cystectomy', Anasthesiologist1: 'Dr. Nadia Salem',
        createdAt: new Date()
      },
      {
        FirstName: 'Tarek', lastName: 'Mohsen', age: 46, gender: 'Male', bloodType: 'B+',
        diagnosis: 'Cataract', fileNU: 'OPH001',
        Department: 'Ophthalmology', surgeon: 'Dr. Sherif Wagdy',
        surgeonAssistent1: 'Dr. Sara Ahmed', operationType: 'Cataract Surgery',
        Anasthesiologist1: 'Dr. Karim Zaki',
        createdAt: new Date()
      }
    ];

    // Insert fake data
    const inserted = await customer.insertMany(fakePatients);
    console.log(`Successfully inserted ${inserted.length} patients`);

    // Display summary
    const stats = {
      total: inserted.length,
      byDepartment: {},
      byGender: {}
    };

    inserted.forEach(p => {
      stats.byDepartment[p.Department] = (stats.byDepartment[p.Department] || 0) + 1;
      stats.byGender[p.gender] = (stats.byGender[p.gender] || 0) + 1;
    });

    console.log('\n=== Database Seeded Successfully ===');
    console.log('Total Patients:', stats.total);
    console.log('\nBy Department:', stats.byDepartment);
    console.log('By Gender:', stats.byGender);
    console.log('\nYou can now view the dashboard with real data!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}
