import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true,
    lowercase: true 
  },
  phone: { 
    type: String, 
    trim: true 
  },
  position: { 
    type: String, 
    required: true,
    trim: true 
  },
  department: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  salary: { 
    type: Number,
    required: true,
    min: 0
  },
  joiningDate: { 
    type: Date, 
    required: true 
  },
  dateOfBirth: { 
    type: Date 
  },
  address: { 
    type: String, 
    trim: true 
  },
  city: { 
    type: String, 
    trim: true 
  },
  state: { 
    type: String, 
    trim: true 
  },
  zipCode: { 
    type: String, 
    trim: true 
  },
  country: { 
    type: String, 
    trim: true 
  },
  maritalStatus: { 
    type: String,
    enum: ['single', 'married', 'divorced', 'widowed', ''],
    default: ''
  },
  emergencyContact: { 
    type: String, 
    trim: true 
  },
  emergencyPhone: { 
    type: String, 
    trim: true 
  },
  profileImage: { 
    type: String 
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'on-leave'],
    default: 'active'
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;
