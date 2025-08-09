import express from 'express';
import { addBookmark, getBookmarks, deleteBookmark } from '../controllers/bookmarkController.js';
import { authenticate } from '../middleware/firebaseAuth.js';

const router = express.Router();

router.post('/', authenticate, addBookmark);
router.get('/', authenticate, getBookmarks);
router.delete('/:id', authenticate, deleteBookmark);

export default router;
