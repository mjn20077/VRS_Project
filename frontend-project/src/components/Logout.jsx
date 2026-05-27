import React from "react";

function Logout({ onLogout, onCancel }) {
  const handleConfirmLogout = () => {
    // Clear any local authentication state or tokens here if needed
    onLogout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full border border-slate-100 p-6 text-center transform scale-100 transition-all duration-300">
        {/* Animated Warning Icon */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 text-red-500 text-3xl mb-4 animate-pulse">
          🚪
        </div>

        {/* Text Headers */}
        <h3 className="text-xl font-black text-slate-800 tracking-tight">
          Exit Fleet Management System?
        </h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium px-2">
          Are you sure you want to log out of the SwiftWheels Fleet Management platform? Any unsaved form modifications will be discarded.
        </p>

        {/* Control Actions Selection */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="w-full order-2 sm:order-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl transition-all"
          >
            Stay Logged In
          </button>
          <button
            type="button"
            onClick={handleConfirmLogout}
            className="w-full order-1 sm:order-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-lg shadow-red-600/20 transition-all transform hover:-translate-y-0.5"
          >
            Confirm Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Logout;