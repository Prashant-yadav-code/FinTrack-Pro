import { useState, useEffect } from "react";
import MainLayout from "../../layouts/MainLayout";
import BudgetCard from "../../components/BudgetCard";
import { getBudgets, createBudget } from "../../api/budgetApi";
import AddBudgetModal from "../../components/AddBudgetModal";


const Budget = () => {

    //for modal
    const [showModal, setShowModal] = useState(false);


    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [month, setMonth] = useState("2026-04");

    useEffect(() => {
        fetchBudgets();
    }, [month]);

    const fetchBudgets = async () => {
        try {
            setLoading(true);
            const data = await getBudgets(month);
            setBudgets(data);
        } catch (err) {
            console.error("Error fetching budgets:", err);
        } finally {
            setLoading(false);
        }
    };

    // 🔄 Loading
    if (loading) {
        return <p className="p-4">Loading budgets...</p>;
    }

    // 🔥 Totals (dynamic)
    const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);


    //handling the save of budgert
    const handleSaveBudget = async (data) => {
        try {
            await createBudget(data);
            fetchBudgets(); // 🔥 refresh list
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <MainLayout>
            <div className="space-y-6">

                {/* Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-semibold text-(--color-text)">
                        Budgets
                    </h1>

                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-(--color-primary) hover:bg-(--color-primary-dark) cursor-pointer px-4 py-2 rounded-lg text-white transition"
                    >
                        + Add Budget
                    </button>


                    {/* 🔥 Month selector (logic added) */}
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="border border-(--color-border) bg-(--color-surface) px-3 py-1.5 rounded-md text-sm"
                    />
                </div>

                {/* Budget Cards */}
                <div className="space-y-4">
                    {budgets.length === 0 ? (
                        <p>No budgets found</p>
                    ) : (
                        budgets.map((b) => (
                            <BudgetCard
                                key={b.id}
                                title={b.category}
                                spent={b.spent}
                                total={b.amount}
                            />
                        ))
                    )}
                </div>

                {/* Summary */}
                <div className="bg-(--color-surface) border p-4 rounded-lg flex justify-between">
                    <div>
                        <p className="text-sm text-(--color-text-muted)">Total Budget</p>
                        <p className="font-semibold">
                            ${totalBudget.toFixed(2)}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-(--color-text-muted)">Spent</p>
                        <p className="font-semibold">
                            ${totalSpent.toFixed(2)}
                        </p>
                    </div>

                </div>



                {showModal && (
                    <AddBudgetModal
                        onClose={() => setShowModal(false)}
                        onSave={handleSaveBudget}
                        selectedMonth={month}
                    />
                )}

            </div>
        </MainLayout>
    );
};

export default Budget;