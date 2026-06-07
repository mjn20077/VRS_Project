import { useState } from "react";
import HomeDashboard from "./HomeDashboard";
import Customers from "./Customers";
import Vehicles from "./Vehicles";
import Reservations from "./Reservations";
import Reports from "./Reports";
import Logout from "./Logout";

function Dashboard({ onLogout, currentUser }) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false); // Closed by default on mobile viewports
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Urutonde rw'amamenyu hamwe n'imipaka y'uburenganzira (adminOnly)
  const allMenuItems = [
    { 
      name: "Dashboard", 
      adminOnly: false,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
        </svg>
      ), 
      comp: <HomeDashboard setTab={setActiveTab} currentUser={currentUser} /> 
    },
    { 
      name: "Customers", 
      adminOnly: false,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ), 
      comp: <Customers currentUser={currentUser} /> 
    },
    { 
      name: "Vehicles", 
      adminOnly: false, // Agent yemerewe kureba imodoka ariko ntabwo yemerewe gufuta cyangwa guhindura
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      ), 
      comp: <Vehicles currentUser={currentUser} /> 
    },
    { 
      name: "Reservations", 
      adminOnly: false,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ), 
      comp: <Reservations currentUser={currentUser} /> 
    },
    { 
      name: "Reports", 
      adminOnly: true, // Iyi menu izagaragara GUSA niba currentUser.Role ari 'Admin'
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ), 
      comp: <Reports currentUser={currentUser} /> 
    },
  ];

  // Kuyungurura amamenyu ashingiye kuri Role y'uwanditse
  const menuItems = allMenuItems.filter(item => !item.adminOnly || currentUser?.Role === 'Admin');

  return (
    <div className="min-h-screen flex bg-slate-100 overflow-x-hidden">
      
      {/* 1. MOBILE BACKDROP OVERLAY */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-20 md:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 2. SIDEBAR NAVIGATION CONTROLLER */}
      <aside 
        className={`bg-slate-900 text-slate-200 transition-all duration-300 flex flex-col z-30 
          fixed inset-y-0 left-0 h-full md:relative min-h-screen shadow-2xl md:shadow-xl
          ${sidebarOpen 
            ? "translate-x-0 w-64 md:w-64" 
            : "-translate-x-full md:translate-x-0 w-64 md:w-20"
          }`}
      >
        {/* Brand Shell */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between h-16 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className={`font-black text-sm lg:text-base tracking-wider text-white transition-opacity ${
              sidebarOpen ? "opacity-100" : "md:opacity-0 lg:hidden"
            }`}>
              VRS-SYSTEM
            </span>
          </div>
          {/* Collapse toggle (Visible on Desktop only) */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="hidden md:block p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
          >
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* Dynamic Route Nav Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isTabActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false); // Auto-collapse overlay panel selection on mobile
                }}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-semibold text-xs transition-all whitespace-nowrap group ${
                  isTabActive 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
                }`}
                title={item.name}
              >
                <span className={`transition-transform duration-200 group-hover:scale-110 ${isTabActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>
                  {item.icon}
                </span>
                <span className={`${sidebarOpen ? "block animate-fadeIn" : "block md:hidden"}`}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Action Bottom Footnote Block */}
        <div className="p-3 border-t border-slate-800 shrink-0">
          <button 
            onClick={() => setShowLogoutModal(true)} 
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-xs text-red-400 hover:bg-red-950/20 transition-all whitespace-nowrap group"
          >
            <span className="text-red-400 group-hover:translate-x-0.5 transition-transform">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </span>
            <span className={`${sidebarOpen ? "block" : "block md:hidden"}`}>
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* 3. CORE VIEWPORT CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 w-full relative">
        
        {/* Dynamic Context Global Header */}
        <header className="bg-white h-16 border-b border-slate-200 px-4 md:px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm print:hidden">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Trigger Toggle Link */}
            <button 
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h2 className="text-sm md:text-base font-black text-slate-900 uppercase tracking-wider">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[9px] md:text-[10px] bg-slate-50 border border-slate-200 font-bold px-2.5 py-1 rounded-full text-slate-700 uppercase tracking-wider shadow-sm">
              <span className={`font-black ${currentUser?.Role === 'Admin' ? 'text-red-600' : 'text-blue-600'}`}>
                {currentUser?.Role || "Agent"}
              </span>
              <span className="text-slate-300 mx-1.5">|</span>
              {currentUser?.Username || "User"}
            </span>
          </div>
        </header>

        {/* Global Component Workspace Container Entry */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-[1600px] w-full mx-auto transition-all duration-300">
          {menuItems.find(item => item.name === activeTab)?.comp}
        </main>
      </div>

      {/* 4. MODAL INSTANTIATOR OVERLAYS */}
      {showLogoutModal && (
        <Logout onLogout={onLogout} onCancel={() => setShowLogoutModal(false)} />
      )}
    </div>
  );
}

export default Dashboard;