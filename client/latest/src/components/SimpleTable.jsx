function SimpleTable({ columns, rows }) {
  const safeRows = Array.isArray(rows) ? rows : [];

  return (
    <div className="overflow-auto border rounded">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="border px-3 py-2 text-left">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {safeRows.length === 0 ? (
            <tr>
              <td className="px-3 py-3" colSpan={columns.length}>
                No records found.
              </td>
            </tr>
          ) : (
            safeRows.map((row, index) => (
              <tr key={row._id || index}>
                {columns.map((column) => (
                  <td key={column.key} className="border px-3 py-2">
                    {column.render
                      ? column.render(row)
                      : (row[column.key] ?? "-")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SimpleTable;
