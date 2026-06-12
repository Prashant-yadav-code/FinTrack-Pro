import { useState } from "react";

const AddBudgetModal = ({ onClose, onSave, selectedMonth }) => {

  // 🔹 Default categories
  const defaultCategories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
  ];

  const [categories, setCategories] = useState(defaultCategories);

  const [form, setForm] = useState({
    category: "",
    amount: "",
  });

  const [saving, setSaving] = useState(false);

  // 🔹 Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Submit
  const handleSubmit = async () => {

    if (!form.category || !form.amount) {
      alert("Please fill all required fields");
      return;
    }

    // 🔥 Check category exists
    const exists = categories.some(
      (cat) => cat.toLowerCase() === form.category.toLowerCase()
    );

    if (!exists) {
      setCategories((prev) => [...prev, form.category]);
    }

    setSaving(true);

    try {
      await onSave({
        category: form.category,
        amount: Number(form.amount),
        month: selectedMonth, // 🔥 IMPORTANT
      });

      onClose();

    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-(--color-surface) p-6 rounded-2xl w-96 space-y-4 shadow-xl">

        <h2 className="text-lg font-semibold text-(--color-text)">
          Add Budget
        </h2>

        {/* CATEGORY */}
        <input
          type="text"
          name="category"
          placeholder="Select or type category"
          list="category-options"
          value={form.category}
          onChange={handleChange}
          className="input"
        />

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

        {/* 🔥 Month display (read-only for UX clarity) */}
        <input
          type="month"
          value={selectedMonth}
          disabled
          className="input opacity-60 cursor-not-allowed"
        />

        {/* BUTTONS */}
        <div className="flex justify-between pt-2">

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

export default AddBudgetModal;