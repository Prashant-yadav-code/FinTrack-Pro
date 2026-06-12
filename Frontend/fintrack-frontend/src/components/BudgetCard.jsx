const BudgetCard = ({ title, spent, total }) => {
  const percentage = Math.min((spent / total) * 100, 100);

  let barColor = "bg-[var(--color-primary)]";

  if (percentage > 80) barColor = "bg-[var(--color-danger)]";
  else if (percentage > 60) barColor = "bg-[var(--color-primary-dark)]";

  // 🔥 Capitalize category
  const formatTitle = (text) =>
    text.charAt(0).toUpperCase() + text.slice(1);

  return (
    <div className="bg-(--color-surface) border border-(--color-primary-light) p-4 rounded-lg space-y-2 shadow-sm">

      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-(--color-text)">
          {formatTitle(title)}
        </span>

        <span className="text-sm text-(--color-text-light)">
          ${spent.toFixed(2)} / ${total.toFixed(2)}
        </span>
      </div>

      <div className="w-full h-2 bg-(--color-border) rounded-full overflow-hidden">
        <div
          className={`${barColor} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* 🔥 FIXED TYPO HERE */}
      <div className="flex justify-between text-xs text-(--color-text-muted)">
        <span>Spent</span>
        <span>{percentage.toFixed(0)}%</span>
      </div>

    </div>
  );
};

export default BudgetCard;