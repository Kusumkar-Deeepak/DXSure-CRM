import { useState } from "react";

function SimpleForm({
  fields,
  onSubmit,
  initialValues = {},
  buttonText = "Save",
}) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);
    setFormData(initialValues);
  };

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-3 mb-4">
      {fields.map((field) => (
        <div
          key={field.name}
          className={field.fullWidth ? "md:col-span-2" : ""}
        >
          <label className="block text-sm mb-1">{field.label}</label>
          {field.type === "select" ? (
            <select
              name={field.name}
              value={formData[field.name] || ""}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
              required={field.required}
            >
              <option value="">Select</option>
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type || "text"}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
              required={field.required}
            />
          )}
        </div>
      ))}

      <div className="md:col-span-2">
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded text-sm"
        >
          {buttonText}
        </button>
      </div>
    </form>
  );
}

export default SimpleForm;
