import Audit from '../models/Audit.js';

export const createAudit = async (req, res) => {
  try {
    const audit = new Audit(req.body);
    const savedAudit = await audit.save();
    res.status(201).json(savedAudit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAudits = async (req, res) => {
  try {
    const audits = await Audit.find().populate('user', 'fullName email');
    res.json(audits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
