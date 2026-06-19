interface StatsCardProps {
  title: string;
  value: string | number;
}

const StatsCard = ({ title, value }: StatsCardProps) => (
  <div className="bg-white p-4 space-y-2 rounded-2xl border border-slate-200 shadow-sm">
    <p className="text-sm font-medium text-slate-800">{title}</p>
    <h3 className="text-2xl font-bold text-[#0a6847]">{value}</h3>
  </div>
);

export default StatsCard;
