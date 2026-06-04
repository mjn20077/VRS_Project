import React from "react";

function Logout({ onLogout, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full border border-slate-100 p-6 text-center">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 text-red-500 text-3xl mb-4">
          🚪
        </div>
        <h3 className="text-xl font-black text-slate-800 tracking-tight">Exit System Loop?</h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium px-2">
          Are you sure you want to log out of the VRS Subsystem platform? Unsaved operational workflows will be broken.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-2">
          <button type="button" onClick={onCancel} className="w-full bg-slate-100 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl">
            Stay Logged In
          </button>
          <button type="button" onClick={onLogout} className="w-full bg-red-600 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-lg shadow-red-600/20">
            Confirm Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Logout;