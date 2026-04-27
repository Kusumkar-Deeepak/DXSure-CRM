import { useEffect, useState } from "react";
import { clientApi, normalizeArrayResponse } from "../../services/api";

function ClientLeadPage() {
  const [rows, setRows] = useState([]);

  const fetchRows = async () => {
    const response = await clientApi.getAll();
    const all = normalizeArrayResponse(response.data, ["clients"]);
    // Show only leads. When a lead is "won", it becomes a "client" and disappears from this view.
    setRows(all.filter((c) => c.category === "lead"));
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const updateStatus = async (id, status) => {
    // If status is changed to "won", we officially make them a client
    const updateData = { status };
    if (status === "won") {
      updateData.category = "client";
    }
    await clientApi.update(id, updateData);
    fetchRows();
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Client Lead</h2>
      <p className="text-sm text-gray-600 mb-4">
        This page shows clients who have been converted from Enquiry.
      </p>

      <div className="overflow-auto border rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">Name</th>
              <th className="border px-3 py-2 text-left">Email</th>
              <th className="border px-3 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item._id}>
                <td className="border px-3 py-2">{item.name}</td>
                <td className="border px-3 py-2">{item.email}</td>
                <td className="border px-3 py-2">
                  <select
                    value={item.status || "new"}
                    onChange={(event) =>
                      updateStatus(item._id, event.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="new">new</option>
                    <option value="in_progress">in progress</option>
                    <option value="won">won</option>
                    <option value="lost">lost</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ClientLeadPage;
