import Feedback from '../models/feedbackSchema.js';
import jwt from 'jsonwebtoken';

const SECRETKEY = 'job_portal;';

// Submit feedback
export const submitFeedback = async (req, res) => {
  try {
    const { message, rating } = req.body;
    if (!message) return res.status(400).json({ success: false, message: 'Message is required' });

    let userId = null;
    let userName = 'Anonymous';
    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, SECRETKEY);
        userId = decoded.id;
        userName = decoded.name;
      } catch (_) {}
    }

    const feedback = await Feedback.create({ userId, userName, message, rating: rating || 5 });
    res.status(200).json({ success: true, message: 'Feedback submitted!', feedback });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error submitting feedback' });
  }
};

// Get all feedbacks
export const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, feedbacks });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error fetching feedbacks' });
  }
};
// Delete feedback by Admin
export const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    await Feedback.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Feedback deleted successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error deleting feedback' });
  }
};
