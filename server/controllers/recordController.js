const Ticket = require("../models/Ticket");
const DayPlan = require("../models/DayPlan");
const Client = require("../models/Client");

const getRecords = async (req, res) => {
  try {
    const { user, date } = req.query;
    const ticketQuery = {};
    const dayPlanQuery = {};
    const clientQuery = {};

    if (user) {
      ticketQuery.createdBy = user;
      dayPlanQuery.createdBy = user;
      clientQuery.createdBy = user;
    }

    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      const dateFilter = { $gte: start, $lt: end };
      ticketQuery.createdAt = dateFilter;
      dayPlanQuery.createdAt = dateFilter;
      clientQuery.createdAt = dateFilter;
    }

    const [tickets, dayPlans, clients] = await Promise.all([
      Ticket.find(ticketQuery).populate("createdBy", "name"),
      DayPlan.find(dayPlanQuery).populate("createdBy", "name"),
      Client.find(clientQuery).populate("createdBy", "name"),
    ]);

    const logs = [
      ...tickets.map((item) => ({
        type: "ticket",
        title: `Ticket Created: ${item.title}`,
        user: item.createdBy?.name || "N/A",
        date: item.createdAt,
      })),
      ...dayPlans.map((item) => ({
        type: "dayplan",
        title: `Day Plan Entry: ${item.task}`,
        user: item.createdBy?.name || "N/A",
        date: item.createdAt,
      })),
      ...clients.map((item) => ({
        type: "client",
        title: `Client Activity: ${item.name} (${item.category})`,
        user: item.createdBy?.name || "N/A",
        date: item.updatedAt,
      })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecords };
