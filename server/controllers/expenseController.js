const Expense = require("../models/Expense");
const Payment = require("../models/Payment");

const createExpense = async (req, res) => {
  try {
    const expense = await Expense.create({
      ...req.body,
      createdBy: req.user.id,
    });
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getExpenses = async (req, res) => {
  try {
    // Admin Master View:
    // 1. Get manually entered income/expenses from Expense table
    // 2. Get automated client/employee payments from Payment table
    const [manualEntries, payments] = await Promise.all([
      Expense.find().sort({ createdAt: -1 }),
      Payment.find().sort({ createdAt: -1 }),
    ]);

    // Map payments to the same look as Expense for the Day Book table
    const autoEntries = payments.map((p) => ({
      _id: p._id,
      type: p.paymentType === "client" ? "income" : "expense",
      title: `${p.paymentType === "client" ? "Client Payment" : "Employee Payout"}: ${p.name}`,
      amount: p.amount,
      note: p.note || "Automated payment record",
      createdAt: p.createdAt,
    }));

    // Merge and sort everything by date
    const allEntries = [...manualEntries, ...autoEntries].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );

    res.json(allEntries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createExpense, getExpenses };
