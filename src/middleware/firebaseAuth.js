import admin from 'firebase-admin';
import User from '../models/User.js';

import dotenv from 'dotenv';
dotenv.config();

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    })
  });
}

// Protect routes
export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer '))
    return res.status(401).json({ message: 'No token provided' });

  const token = authHeader.split(' ')[1];

  try {
    const decoded = await admin.auth().verifyIdToken(token);

    // Find or create user in Mongo by Firebase UID
    let user = await User.findOne({ firebaseUid: decoded.uid });
    if (!user) {
      user = new User({
        firebaseUid: decoded.uid,
        email: decoded.email,
        name: decoded.name || '',
        avatar: decoded.picture || ''
      });
      await user.save();
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
