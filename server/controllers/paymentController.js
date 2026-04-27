const Payment = require("../models/Payment");

const createPayment = async (req, res) => {
  try {
    const paymentData = {
      ...req.body,
      createdBy: req.user.id,
    };

    // Real-world logic: If employee, force the name to their own name
    if (req.user.role === "employee") {
      paymentData.name = req.user.name;
    }

    const payment = await Payment.create(paymentData);
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPayments = async (req, res) => {
  try {
    const { paymentType } = req.query;
    let query = {};

    if (paymentType) {
      query.paymentType = new RegExp(`^${paymentType}$`, "i");
    }

    // PRIVACY FIX: Employees can only see payments where the name matches theirs
    if (req.user.role === "employee") {
      query.name = req.user.name;
    }

    const payments = await Payment.find(query).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPayment, getPayments };
