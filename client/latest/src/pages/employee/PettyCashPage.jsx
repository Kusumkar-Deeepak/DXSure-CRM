import { useEffect, useState } from "react";
import SimpleForm from "../../components/SimpleForm";
import SimpleTable from "../../components/SimpleTable";
import { expenseApi, normalizeArrayResponse } from "../../services/api";

function PettyCashPage() {
  const [rows, setRows] = useState([]);

  const fetchRows = async () => {
    const response = await expenseApi.getAll();
    const expenseRows = normalizeArrayResponse(response.data, ["expenses"]);
    setRows(expenseRows.filter((item) => item.type === "expense"));
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const handleCreate = async (data) => {
    await expenseApi.create({
      ...data,
      type: "expense",
      amount: Number(data.amount),
    });
    fetchRows();
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Petty Cash Entry</h2>
      <SimpleForm
        fields={[
          { name: "title", label: "Title", required: true },
          { name: "amount", label: "Amount", type: "number", required: true },
          { name: "note", label: "Note" },
        ]}
        onSubmit={handleCreate}
      />
      <SimpleTable
        columns={[
          { key: "title", label: "Title" },
          { key: "amount", label: "Amount" },
          { key: "note", label: "Note" },
        ]}
        rows={rows}
      />
    </div>
  );
}

export default PettyCashPage;
