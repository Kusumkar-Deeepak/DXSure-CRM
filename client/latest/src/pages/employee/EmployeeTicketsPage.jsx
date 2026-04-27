import { useEffect, useState } from "react";
import SimpleTable from "../../components/SimpleTable";
import { normalizeArrayResponse, ticketApi } from "../../services/api";

function EmployeeTicketsPage() {
  const [tickets, setTickets] = useState([]);

  const fetchTickets = async () => {
    // Note: In a real app, the backend would filter by the logged-in user.
    const response = await ticketApi.getAll();
    setTickets(normalizeArrayResponse(response.data, ["tickets"]));
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">My Assigned Tickets</h2>
      <SimpleTable
        columns={[
          { key: "title", label: "Title" },
          { key: "description", label: "Description" },
          { key: "priority", label: "Priority" },
          { key: "status", label: "Status" },
          {
            key: "createdAt",
            label: "Assigned Date",
            render: (row) => new Date(row.createdAt).toLocaleDateString(),
          },
        ]}
        rows={tickets}
      />
    </div>
  );
}

export default EmployeeTicketsPage;
