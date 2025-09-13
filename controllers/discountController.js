import Discount from '../models/Discount.js';

export const createDiscount = async (req, res) => {
  try {
    const discount = new Discount(req.body);
    const savedDiscount = await discount.save();
    res.status(201).json(savedDiscount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDiscounts = async (req, res) => {
  try {
    const discounts = await Discount.find();
    res.json(discounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
