import React from "react";

function HomeDashboard({ setTab }) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl shadow-xl text-white">
        <h1 className="text-2xl md:text-3xl font-black mb-2">SwiftWheels Operational Panel</h1>
        <p className="text-blue-100 text-sm max-w-xl leading-relaxed font-medium">
          Digital operational logs for Kigali transport lines. Maintain control metrics over vehicles, driver parameters, and route histories[cite: 8, 9].
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onClick={() => setTab("Drivers")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <div className="text-xl mb-2 p-2 bg-blue-50 text-blue-600 w-fit rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all"></div>
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Add System Drivers</h3>
          <p className="text-xs text-slate-400">Register fresh professional licenses and phone indices into database modules[cite: 24, 34].</p>
        </div>
        <div onClick={() => setTab("Vehicles")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <div className="text-xl mb-2 p-2 bg-indigo-50 text-indigo-600 w-fit rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all"></div>
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Fleet Asset Management</h3>
          <p className="text-xs text-slate-400">Index transport units, review volume capacities, and plate codes[cite: 23, 43].</p>
        </div>
        <div onClick={() => setTab("Trips")} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer group">
          <div className="text-xl mb-2 p-2 bg-amber-50 text-amber-600 w-fit rounded-lg group-hover:bg-amber-600 group-hover:text-white transition-all"></div>
          <h3 className="font-bold text-slate-800 mb-1 text-sm">Dispatch Log Center</h3>
          <p className="text-xs text-slate-400">Execute full updates, delete workflows, or handle new assignments[cite: 25, 119].</p>
        </div>
      </div>
    </div>
  );
}

export default HomeDashboard;