import { useEffect, useState } from "react";
import SimpleTable from "../../components/SimpleTable";
import { dayPlanApi, normalizeArrayResponse } from "../../services/api";

function DayPlanViewPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const fetchRows = async () => {
      const response = await dayPlanApi.getAll();
      setRows(normalizeArrayResponse(response.data, ["dayPlans"]));
    };

    fetchRows();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Day Plan View</h2>
      <SimpleTable
        columns={[
          { key: "task", label: "Task" },
          {
            key: "date",
            label: "Date",
            render: (row) => new Date(row.date).toLocaleDateString(),
          },
          { key: "status", label: "Status" },
          {
            key: "createdBy",
            label: "Employee",
            render: (row) => row.createdBy?.name || "-",
          },
        ]}
        rows={rows}
      />
    </div>
  );
}

export default DayPlanViewPage;
