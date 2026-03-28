import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  
  // สไตล์ปุ่มเมนู
  const activeBtn = "bg-blue-600 text-white px-6 py-2 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all";
  const inactiveBtn = "text-slate-500 hover:text-blue-600 px-6 py-2 transition-all font-semibold";

  return (
    // จุดที่ 1: ใส่ min-h-screen และ bg-slate-50 เพื่อให้พื้นหลังดูสะอาด
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center w-full">
      
      {/* --- Navbar --- */}
      <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 flex justify-center">
        <div className="w-full max-w-7xl px-8 h-20 flex items-center justify-between">
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter">
            INVENTORY<span className="text-blue-600">.PRO</span>
          </h1>
          
          <div className="flex bg-slate-100/50 p-1.5 rounded-[1.5rem] border border-slate-200/50">
            <Link to="/" className={location.pathname === '/' ? activeBtn : inactiveBtn}>
              Dashboard
            </Link>
            <Link to="/products" className={location.pathname === '/products' ? activeBtn : inactiveBtn}>
              Manage
            </Link>
          </div>
        </div>
      </nav>

      {/* --- Main Content (หัวใจสำคัญของการจัดกึ่งกลาง) --- */}
      {/* จุดที่ 2: ใช้ w-full max-w-7xl เพื่อไม่ให้มันแผ่กว้างเกินไป และ flex flex-col items-center */}
      <main className="w-full max-w-7xl py-12 px-8 flex flex-col items-center">
        <div className="w-full flex flex-col items-center">
          <Outlet />
        </div>
      </main>
    </div>
  );
}