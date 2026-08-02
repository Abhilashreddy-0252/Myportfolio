const ContactInfo = require('../models/ContactInfo');

// @desc    Get contact information
// @route   GET /api/contact-info
const getContactInfo = async (req, res, next) => {
  try {
    let contact = await ContactInfo.findOne();
    if (!contact) {
      contact = await ContactInfo.create({});
    }
    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact information
// @route   PUT /api/contact-info
const updateContactInfo = async (req, res, next) => {
  try {
    let contact = await ContactInfo.findOne();
    if (!contact) {
      contact = await ContactInfo.create(req.body);
    } else {
      contact = await ContactInfo.findByIdAndUpdate(contact._id, req.body, { new: true, runValidators: true });
    }
    res.json({ success: true, message: 'Contact details updated successfully', data: contact });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getContactInfo,
  updateContactInfo
};
