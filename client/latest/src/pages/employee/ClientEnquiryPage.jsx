import { useEffect, useState } from "react";
import SimpleForm from "../../components/SimpleForm";
import SimpleTable from "../../components/SimpleTable";
import { clientApi, normalizeArrayResponse } from "../../services/api";

function ClientEnquiryPage() {
  const [rows, setRows] = useState([]);

  const fetchRows = async () => {
    const response = await clientApi.getAll({ category: "enquiry" });
    setRows(normalizeArrayResponse(response.data, ["clients"]));
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const handleCreate = async (data) => {
    await clientApi.create({ ...data, category: "enquiry" });
    fetchRows();
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Client Enquiry</h2>
      <SimpleForm
        fields={[
          { name: "name", label: "Name", required: true },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone" },
          { name: "company", label: "Company" },
        ]}
        onSubmit={handleCreate}
      />
      <SimpleTable
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone" },
          { key: "company", label: "Company" },
          { key: "status", label: "Status" },
        ]}
        rows={rows}
      />
    </div>
  );
}

export default ClientEnquiryPage;
