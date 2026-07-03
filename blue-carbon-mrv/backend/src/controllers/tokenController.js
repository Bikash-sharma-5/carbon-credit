const Token = require('../models/Token');

exports.mintToken = async (req, res) => {
  try {
    const token = await Token.create(req.body);
    res.json(token);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
