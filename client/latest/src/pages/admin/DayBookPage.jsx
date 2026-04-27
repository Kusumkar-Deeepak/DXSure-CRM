import { useEffect, useState } from "react";
import SimpleForm from "../../components/SimpleForm";
import SimpleTable from "../../components/SimpleTable";
import { expenseApi, normalizeArrayResponse } from "../../services/api";

function DayBookPage() {
  const [rows, setRows] = useState([]);

  const fetchRows = async () => {
    const response = await expenseApi.getAll();
    setRows(normalizeArrayResponse(response.data, ["expenses"]));
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const handleCreate = async (data) => {
    await expenseApi.create({ ...data, amount: Number(data.amount) });
    fetchRows();
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Day Book (Profit/Loss)</h2>

      <SimpleForm
        fields={[
          {
            name: "type",
            label: "Type",
            type: "select",
            required: true,
            options: [
              { label: "Income", value: "income" },
              { label: "Expense", value: "expense" },
            ],
          },
          { name: "title", label: "Title", required: true },
          { name: "amount", label: "Amount", type: "number", required: true },
          { name: "note", label: "Note" },
        ]}
        onSubmit={handleCreate}
      />

      <SimpleTable
        columns={[
          {
            key: "type",
            label: "Type",
            render: (row) => (
              <span
                className={`font-semibold ${
                  row.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {row.type.toUpperCase()}
              </span>
            ),
          },
          { key: "title", label: "Title" },
          { key: "amount", label: "Amount", render: (row) => `₹${row.amount}` },
          { key: "note", label: "Note" },
          {
            key: "createdAt",
            label: "Date",
            render: (row) => new Date(row.createdAt).toLocaleDateString(),
          },
        ]}
        rows={rows}
      />
    </div>
  );
}

export default DayBookPage;
