import { useEffect, useState } from "react";
import { dashboardApi } from "../../services/api";

function AdminDashboard() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    const fetchSummary = async () => {
      const response = await dashboardApi.getSummary();
      setSummary(response.data);
    };

    fetchSummary();
  }, []);

  const cards = [
    { label: "Users", value: summary.users || 0 },
    { label: "Tickets", value: summary.tickets || 0 },
    { label: "Clients", value: summary.clients || 0 },
    { label: "Day Plans", value: summary.dayPlans || 0 },
    { label: "Entries", value: summary.expenses || 0 },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Admin Dashboard</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {cards.map((card) => (
          <div key={card.label} className="border rounded p-4 bg-blue-50">
            <p className="text-sm text-gray-700">{card.label}</p>
            <p className="text-2xl font-semibold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
