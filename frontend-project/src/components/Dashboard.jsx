import { useState } from "react";
import HomeDashboard from "./HomeDashboard";
import Drivers from "./Drivers";
import Vehicles from "./Vehicles";
import Trips from "./Trips";
import Reports from "./Reports";
import Logout from "./Logout";

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false); // 2. Add state for modal visibility

  const menuItems = [
    { name: "Dashboard", icon: "", comp: <HomeDashboard setTab={setActiveTab} /> },
    { name: "Drivers", icon: "", comp: <Drivers /> },
    { name: "Vehicles", icon: "", comp: <Vehicles /> },
    { name: "Trips", icon: "", comp: <Trips /> },
    { name: "Reports", icon: "", comp: <Reports /> },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Dynamic Responsive Sidebar */}
      <aside className={`bg-slate-900 text-slate-200 transition-all duration-300 flex flex-col z-20 ${sidebarOpen ? "w-64" : "w-20"} fixed md:relative h-full min-h-screen shadow-xl`}>
        <div className="p-4 border-b border-slate-800 flex items-center justify-between h-16">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="text-xl"></span>
            {sidebarOpen && <span className="font-black text-base tracking-wider text-white">SWIFT-FMS</span>}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-xs">
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-sm transition-all whitespace-nowrap ${activeTab === item.name ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}`}
            >
              <span className="text-base">{item.icon}</span>
              {sidebarOpen && <span>{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* Trigger Logout Modal instead of direct action */}
        <div className="p-3 border-t border-slate-800">
          <button 
            onClick={() => setShowLogoutModal(true)} 
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-sm text-red-400 hover:bg-red-950/30 transition-all whitespace-nowrap"
          >
            <span></span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 ml-20 md:ml-0">
        <header className="bg-white h-16 border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <h2 className="text-lg font-black text-slate-800 tracking-tight">{activeTab}</h2>
          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-emerald-50 font-bold px-2.5 py-1 rounded-full text-emerald-700 uppercase tracking-wider border border-emerald-200">welcome</span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-[1600px] w-full mx-auto">
          {menuItems.find(item => item.name === activeTab)?.comp}
        </main>
      </div>

      {/* 3. Conditional Modal Overlay Render */}
      {showLogoutModal && (
        <Logout 
          onLogout={onLogout} 
          onCancel={() => setShowLogoutModal(false)} 
        />
      )}
    </div>
  );
}

export default Dashboard;