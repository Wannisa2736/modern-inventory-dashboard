import { Package, TrendingUp, AlertCircle } from 'lucide-react';
import { useProducts } from '../app/contexts/ProductContext';

// 1. Interface สำหรับ Props
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend: string;
  iconBg: string;
  iconColor: string;
  accentColor: string;
  valueColor?: string;
}

export default function Dashboard() {
  const { products } = useProducts();

  const totalProductTypes = products.length;
  const totalStockValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const outOfStockCount = products.filter((p) => p.quantity === 0).length;

  return (
    <div className="w-full flex flex-col items-center animate-in fade-in duration-700">
      
      {/* 🏷️ Header Section: ปรับเป็น Summary Overview และเอาคำอธิบายออก */}
      <div className="w-full mb-10 bg-white/90 backdrop-blur-md p-10 rounded-[2.5rem] shadow-sm border border-white/60">
        <h1 className="text-5xl font-bold text-slate-900 tracking-tight">
          Summary Overview
        </h1>
      </div>

      {/* 🗂️ Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl">
        
        <StatCard 
          icon={<Package size={28} />}
          label="Total Product Types"
          value={totalProductTypes}
          trend="+2 new items this month"
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          accentColor="border-l-blue-500"
        />

        <StatCard 
          icon={<TrendingUp size={28} />}
          label="Total Stock Value"
          value={`$${totalStockValue.toLocaleString()}`}
          trend="Market value adjusted"
          iconBg="bg-green-50"
          iconColor="text-green-600"
          accentColor="border-l-green-500"
        />

        <StatCard 
          icon={<AlertCircle size={28} />}
          label="Out of Stock Items"
          value={outOfStockCount}
          trend="Requires immediate restock"
          iconBg="bg-red-50"
          iconColor="text-red-600"
          accentColor="border-l-red-500"
          valueColor="text-red-600"
        />

      </div>
    </div>
  );
}

// 🛠️ Component ย่อย: StatCard
function StatCard({ 
  icon, 
  label, 
  value, 
  trend, 
  iconBg, 
  iconColor, 
  accentColor, 
  valueColor = "text-slate-900" 
}: StatCardProps) {
  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-l-[10px] ${accentColor}`}>
      
      <div className="flex items-center gap-4 mb-8">
        <div className={`p-4 ${iconBg} ${iconColor} rounded-2xl shadow-inner`}>
          {icon}
        </div>
        <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">{label}</p>
      </div>

      <div className="flex flex-col gap-1">
        <p className={`text-6xl font-black tracking-tighter mb-2 ${valueColor}`}>
          {value}
        </p>
        <div className="flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full ${accentColor.includes('red') ? 'bg-red-500' : 'bg-green-500'}`}></div>
           <p className="text-sm font-bold text-slate-400">{trend}</p>
        </div>
      </div>
      
    </div>
  );
}