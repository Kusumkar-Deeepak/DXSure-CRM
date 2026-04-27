import { useEffect, useState } from "react";
import SimpleForm from "../../components/SimpleForm";
import SimpleTable from "../../components/SimpleTable";
import {
  normalizeArrayResponse,
  paymentApi,
  userApi,
} from "../../services/api";

function AdminPaymentPage() {
  const [payments, setPayments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const fetchData = async () => {
    const [paymentRes, userRes] = await Promise.all([
      paymentApi.getAll({ paymentType: "employee" }),
      userApi.getAll(),
    ]);
    setPayments(normalizeArrayResponse(paymentRes.data, ["payments"]));

    const allUsers = normalizeArrayResponse(userRes.data, ["users"]);
    setEmployees(allUsers.filter((u) => u.role === "employee"));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (data) => {
    // Admin sets the name from the selected employee
    const selectedEmp = employees.find((e) => e._id === data.employeeId);
    await paymentApi.create({
      paymentType: "employee",
      name: selectedEmp.name,
      amount: Number(data.amount),
      note: data.note,
      // We don't overwrite createdBy here so the backend knows Admin created it,
      // but the 'name' field ensures it shows up for the right employee.
    });
    fetchData();
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Manage Employee Payments (Payroll)
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Select an employee and record their salary or incentive payment.
      </p>

      <SimpleForm
        fields={[
          {
            name: "employeeId",
            label: "Select Employee",
            type: "select",
            required: true,
            options: employees.map((emp) => ({
              label: emp.name,
              value: emp._id,
            })),
          },
          { name: "amount", label: "Amount", type: "number", required: true },
          { name: "note", label: "Note (e.g. April Salary)", fullWidth: true },
        ]}
        onSubmit={handleCreate}
      />

      <SimpleTable
        columns={[
          { key: "name", label: "Employee Name" },
          { key: "amount", label: "Amount", render: (row) => `₹${row.amount}` },
          { key: "note", label: "Note" },
          {
            key: "createdAt",
            label: "Date",
            render: (row) => new Date(row.createdAt).toLocaleDateString(),
          },
        ]}
        rows={payments}
      />
    </div>
  );
}

export default AdminPaymentPage;
