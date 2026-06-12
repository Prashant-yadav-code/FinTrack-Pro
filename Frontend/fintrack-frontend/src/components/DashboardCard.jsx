const DashboardCard = ({ title, amount, type }) => {
  let textColor = "text-[var(--color-text)]";

  if (type === "income") textColor = "text-[var(--color-primary)]";
  if (type === "expense") textColor = "text-[var(--color-danger)]";
  if (type === "balance") textColor = "text-[var(--color-success)]";
  if (type === "savings") textColor = "text-[var(--color-primary-dark)]";

  return (
    <div className="bg-(--color-surface) border border-(--color-primary-light) p-4 rounded-lg shadow-sm hover:shadow-md transition">
      
      <p className="text-sm text-(--color-primary-light)">
        {title}
      </p>

      <h2 className={`text-xl font-bold ${textColor}`}>
        {amount}
      </h2>

    </div>
  );
};

export default DashboardCard;