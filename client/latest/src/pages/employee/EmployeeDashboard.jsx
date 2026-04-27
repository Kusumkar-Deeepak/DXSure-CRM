import { useEffect, useState } from "react";
import { dashboardApi } from "../../services/api";

function EmployeeDashboard() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    const fetchSummary = async () => {
      const response = await dashboardApi.getSummary();
      setSummary(response.data);
    };

    fetchSummary();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Employee Dashboard</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="border rounded p-4 bg-green-50">
          <p className="text-sm">Total Clients</p>
          <p className="text-2xl font-semibold">{summary.clients || 0}</p>
        </div>
        <div className="border rounded p-4 bg-green-50">
          <p className="text-sm">Tickets</p>
          <p className="text-2xl font-semibold">{summary.tickets || 0}</p>
        </div>
        <div className="border rounded p-4 bg-green-50">
          <p className="text-sm">Day Plans</p>
          <p className="text-2xl font-semibold">{summary.dayPlans || 0}</p>
        </div>
        <div className="border rounded p-4 bg-green-50">
          <p className="text-sm">Payments</p>
          <p className="text-2xl font-semibold">{summary.expenses || 0}</p>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
