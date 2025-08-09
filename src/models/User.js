import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true }, // ID from Firebase
  email: { type: String, required: true, unique: true },
  name: { type: String },
  avatar: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
