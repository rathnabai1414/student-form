const Enquiry = require('../models/Enquiry');

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private
const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find()
      .populate('submittedBy', 'name email')
      .sort({ createdAt: -1 });
    
    console.log(`📋 Retrieved ${enquiries.length} enquiries`);
    res.json(enquiries);
  } catch (error) {
    console.error('❌ Get enquiries error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single enquiry
// @route   GET /api/enquiries/:id
// @access  Private
const getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
      .populate('submittedBy', 'name email');

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json(enquiry);
  } catch (error) {
    console.error('❌ Get enquiry error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new enquiry
// @route   POST /api/enquiries
// @access  Private
const createEnquiry = async (req, res) => {
  try {
    const { studentName, email, phone, course, qualification, message } = req.body;

    console.log('📝 Creating enquiry for:', studentName);

    const enquiry = await Enquiry.create({
      studentName,
      email,
      phone,
      course,
      qualification,
      message,
      submittedBy: req.user._id
    });

    console.log('✅ Enquiry created successfully:', enquiry._id);
    res.status(201).json(enquiry);
  } catch (error) {
    console.error('❌ Create enquiry error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update enquiry
// @route   PUT /api/enquiries/:id
// @access  Private
const updateEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    const updatedEnquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    console.log('✅ Enquiry updated:', updatedEnquiry._id);
    res.json(updatedEnquiry);
  } catch (error) {
    console.error('❌ Update enquiry error:', error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private
const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    await enquiry.deleteOne();
    console.log('✅ Enquiry deleted:', req.params.id);
    res.json({ message: 'Enquiry removed' });
  } catch (error) {
    console.error('❌ Delete enquiry error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get enquiry statistics
// @route   GET /api/enquiries/stats
// @access  Private
const getEnquiryStats = async (req, res) => {
  try {
    const total = await Enquiry.countDocuments();
    const pending = await Enquiry.countDocuments({ status: 'pending' });
    const contacted = await Enquiry.countDocuments({ status: 'contacted' });
    const completed = await Enquiry.countDocuments({ status: 'completed' });

    res.json({
      total,
      pending,
      contacted,
      completed
    });
  } catch (error) {
    console.error('❌ Get stats error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEnquiries,
  getEnquiryById,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry,
  getEnquiryStats
};