import mongoose from 'mongoose';

const BalakSchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: [true, 'Name is required'] 
  },
  phoneNumber: { 
    type: String, 
    required: [true, 'Mobile number is required'],
    unique: true 
  },
  standard: { 
    type: String, 
    required: [true, 'Grade/Standard is required'] 
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  photoUrl: { 
    type: String,
    required: [true, 'Profile photo is required']
  },
  sabhaName: { 
    type: String, 
    default: "Akshar Colony" 
  }
}, { 
  timestamps: true // Automatically adds createdAt and updatedAt
});

export default mongoose.models.Balak || mongoose.model('Balak', BalakSchema);