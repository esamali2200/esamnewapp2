const mongoose = require("mongoose");
const Schema = mongoose.Schema;
 
// Define the Staff Schema
const staffSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, required: true },
    age: { type: Number, min: 18 },
    mobileNumber: { type: String, required: true },
    bloodType: String,
    address: String,
    country: String,
    staffType: { type: String, required: true },
    department: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    specialization: String,
    licenseNumber: String,
    experience: Number,
    joiningDate: Date,
    email: String,
    emergencyContactName: String,
    emergencyContactNumber: String,
    emergencyRelationship: String,
    qualifications: String,
    notes: String,
    status: { type: String, default: 'Active', enum: ['Active', 'On Leave', 'Inactive'] }
  },
  { timestamps: true }
);
 
// Create a model based on that schema
const Staff = mongoose.model("Staff", staffSchema);
 
// Export the model
module.exports = Staff;
