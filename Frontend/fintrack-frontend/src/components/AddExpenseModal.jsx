import { useState } from "react";

const AddExpenseModal = ({ onClose, onSave }) => {

  // 🔹 Default categories (initial suggestions)
  const defaultCategories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
  ];

  // 🔹 Categories state (can grow dynamically)
  const [categories, setCategories] = useState(defaultCategories);

  // 🔹 Form state
  const [form, setForm] = useState({
    category: "",
    amount: "",
    date: "",
    description: "",
  });

  // 🔹 Loading state for button
  const [saving, setSaving] = useState(false);

  // 🔹 Handle input changes (for all fields)
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Submit function
  const handleSubmit = async () => {

    // ✅ Basic validation
    if (!form.category || !form.amount || !form.date) {
      alert("Please fill all required fields");
      return;
    }

    // 🔥 Check if category already exists (case-insensitive)
    const exists = categories.some(
      (cat) => cat.toLowerCase() === form.category.toLowerCase()
    );

    // 🔥 If new category → add to list
    if (!exists) {
      setCategories((prev) => [...prev, form.category]);
    }

    setSaving(true);

    try {
      // 🔹 Call parent function (API call happens there)
      await onSave({
        ...form,
        amount: Number(form.amount), // convert to number
      });

      onClose(); // close modal after success

    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 ">

      <div className="bg-(--color-surface)  p-6 rounded-2xl w-96 space-y-4 shadow-xl">

        <h2 className="text-lg font-semibold text-(--color-text)">
          Add Expense
        </h2>

        {/* 🔥 CATEGORY INPUT (Dropdown + Typing) */}
        <input
          type="text"
          name="category"
          placeholder="Select or type category"
          list="category-options"   // 🔹 connects to datalist
          value={form.category}     // 🔹 controlled input
          onChange={handleChange}
          className="input"
        />

        {/* 🔥 DROPDOWN OPTIONS (suggestions) */}
        <datalist id="category-options">
          {categories.map((cat) => (
            <option key={cat} value={cat} />
          ))}
        </datalist>

        {/* AMOUNT */}
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          onChange={handleChange}
          className="input"
        />

        {/* DATE */}
        <input
          type="date"
          name="date"
          onChange={handleChange}
          className="input"
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="input resize-none"
        />

        {/* BUTTONS */}
        <div className="flex justify-between pt-2 ">

          <button
            onClick={onClose}
            className="bg-gray-200 px-4 py-2 rounded-lg cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={saving}
            className="bg-(--color-primary) px-4 py-2 rounded-lg text-white cursor-pointer"
          >
            {saving ? "Saving..." : "Save"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default AddExpenseModal;