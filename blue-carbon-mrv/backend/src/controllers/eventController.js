const Event = require('../models/Event');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads folder if it doesn't exist
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Middleware to handle multiple files (field name 'files' must match frontend)
exports.uploadMiddleware = upload.array('files');

// Controller to upload event
exports.uploadEvent = async (req, res) => {
  try {
    console.log('Form data:', req.body);
    console.log('Files:', req.files);

   const fileUrls = req.files
  ? req.files.map(f => `http://localhost:5000/uploads/${f.filename}`)
  : [];
console.log('File URLs:', fileUrls);
const event = await Event.create({
  projectId: req.body.projectId,
  co2eEstimate: req.body.co2eEstimate,
  imageUrl: fileUrls,
  verified: false
});


    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Controller to verify event
exports.verifyEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true }
    );
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
