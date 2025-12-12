const express = require('express');
const router = express.Router();
const {
  getEnquiries,
  getEnquiryById,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry,
  getEnquiryStats
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');

router.route('/').get(protect, getEnquiries).post(protect, createEnquiry);
router.get('/stats', protect, getEnquiryStats);
router
  .route('/:id')
  .get(protect, getEnquiryById)
  .put(protect, updateEnquiry)
  .delete(protect, deleteEnquiry);

module.exports = router;