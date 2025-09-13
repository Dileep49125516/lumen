import mongoose from 'mongoose';

const auditSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  action: String,
  description: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const Audit = mongoose.model('Audit', auditSchema);

export default Audit;
