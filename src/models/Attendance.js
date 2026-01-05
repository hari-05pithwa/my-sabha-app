import mongoose from 'mongoose';

const AttendanceSchema = new mongoose.Schema({
  date: { 
    type: Date, 
    required: true,
    unique: true // One document per Sunday
  },
  month: { 
    type: String, // Format: "January-2026"
    required: true 
  },
  sabhaLabel: { 
    type: String, 
    default: "Regular Sabha" 
  },
  records: [
    {
      balakId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Balak', 
        required: true 
      },
      status: { 
        type: String, 
        enum: ['present', 'absent'], 
        default: 'absent' 
      }
    }
  ]
}, { 
  timestamps: true 
});

export default mongoose.models.Attendance || mongoose.model('Attendance', AttendanceSchema);