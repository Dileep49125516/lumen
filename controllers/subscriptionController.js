import Subscription from '../models/Subscription.js';

export const createSubscription = async (req, res) => {
  try {
    const subscription = new Subscription(req.body);
    const savedSubscription = await subscription.save();
    res.status(201).json(savedSubscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate('user', 'fullName email')
      .populate('plan', 'name price');
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
