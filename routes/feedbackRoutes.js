import express from 'express';
import { submitFeedback, getAllFeedbacks, deleteFeedback } from '../controller/feedbackController.js';

const router = express.Router();

router.post('/submit', submitFeedback);
router.get('/all', getAllFeedbacks);
router.delete('/delete/:id', deleteFeedback);

export default router;
