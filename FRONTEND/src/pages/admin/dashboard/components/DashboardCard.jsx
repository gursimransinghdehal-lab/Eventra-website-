const DashboardCard = ({ title, count }) => {
  return (
    <div className="bg-[#020617] border border-zinc-800 rounded-2xl p-4 md:p-5">
      <div className="flex justify-between items-center">
        <h2 className="text-zinc-400 text-sm">{title}</h2>
      </div>
      <h3 className="text-2xl md:text-3xl font-bold mt-3">{count}</h3>
    </div>
  );
};

export default DashboardCard;
