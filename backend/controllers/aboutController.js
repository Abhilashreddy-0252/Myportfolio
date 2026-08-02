const About = require('../models/About');

// @desc    Get About section content
// @route   GET /api/about
const getAbout = async (req, res, next) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }
    res.json({ success: true, data: about });
  } catch (error) {
    next(error);
  }
};

// @desc    Update About section content
// @route   PUT /api/about
const updateAbout = async (req, res, next) => {
  try {
    let about = await About.findOne();
    const updateData = { ...req.body };

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    if (!about) {
      about = await About.create(updateData);
    } else {
      about = await About.findByIdAndUpdate(about._id, updateData, { new: true });
    }

    res.json({ success: true, message: 'About section updated successfully', data: about });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAbout,
  updateAbout
};
