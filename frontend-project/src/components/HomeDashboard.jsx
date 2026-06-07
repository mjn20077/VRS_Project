import React from "react";

function HomeDashboard({ setTab }) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl shadow-xl text-white">
        <h1 className="text-2xl md:text-3xl font-black mb-2">SWiftWheels Enterprises ltd Operational Panel</h1>
        <p className="text-blue-100 text-sm max-w-xl leading-relaxed font-medium">
          Digital operational logs for Kigali transport lines. Maintain control metrics over fleet assets, reservations, and customer demographics logs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onClick={() => setTab("Customers")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Customer Management</h3>
          <p className="text-xs text-slate-400">Register fresh customer profiles, credentials, and track rental logs modules.</p>
        </div>
        <div onClick={() => setTab("Vehicles")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Fleet Asset Setup</h3>
          <p className="text-xs text-slate-400">Index high-value transport units, assign plate configurations, and change statuses.</p>
        </div>
        <div onClick={() => setTab("Reservations")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Reservation Terminal</h3>
          <p className="text-xs text-slate-400">Instantiate booking sequences, authorize temporal tracking data, and update balances.</p>
        </div>
      </div>
    </div>
  );
}

export default HomeDashboard;