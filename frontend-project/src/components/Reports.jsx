import { useState, useEffect } from "react";

function Reports() {
  const [reportData, setReportData] = useState([]);
  const [totalFuel, setTotalFuel] = useState(0);

  useEffect(() => {
    fetchAggregatedReports();
  }, []);

  const fetchAggregatedReports = async () => {
    const res = await fetch("http://localhost:5000/api/reports/trips");
    if (res.ok) {
      const data = await res.json();
      setReportData(data);
      const fuelSum = data.reduce((sum, trip) => sum + parseFloat(trip.FuelUsed || 0), 0);
      setTotalFuel(fuelSum);
    }
  };

  return (
    <div className="space-y-6">
      {/* Analytics KPI Section [cite: 131] */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Logged Trips</h4>
          <p className="text-2xl font-black text-slate-800 mt-1">{reportData.length} Dispatches</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Aggregated Fuel Consumed</h4>
          <p className="text-2xl font-black text-blue-600 mt-1">{totalFuel.toFixed(2)} Liters</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active In-Circulation Loops</h4>
          <p className="text-2xl font-black text-amber-500 mt-1">
            {reportData.filter(t => t.TripStatus !== 'Completed').length} En-Route
          </p>
        </div>
      </div>

      {/* Main Examination Report Table [cite: 132] */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Comprehensive Transport Audit Trail Log</h3>
          <button onClick={window.print} className="bg-blue-600 text-white font-bold px-3 py-1 rounded-lg text-[11px] hover:bg-blue-700 transition">Print PDF Document</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 font-bold uppercase border-b border-slate-200">
              <tr>
                <th className="p-3">Trip ID</th>
                <th className="p-3">Driver Name</th>
                <th className="p-3">Plate Code</th>
                <th className="p-3">Departure</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Timelines</th>
                <th className="p-3 text-right">Fuel Used</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {reportData.map((report) => (
                <tr key={report.TripID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-mono font-bold text-slate-600">{report.TripID}</td>
                  <td className="p-3 text-slate-900">{report.DriverName || <span className="text-red-400 text-[10px]">Unmapped</span>}</td>
                  <td className="p-3 font-mono text-indigo-600 font-bold">{report.PlateNumber || <span className="text-red-400 text-[10px]">Unmapped</span>}</td>
                  <td className="p-3 text-slate-700">{report.DepartureLocation}</td>
                  <td className="p-3 text-slate-700">{report.Destination}</td>
                  <td className="p-3 text-slate-500">
                    {report.DepartureDate.split("T")[0]} {report.ReturnDate ? `➔ ${report.ReturnDate.split("T")[0]}` : " (Open Loop)"}
                  </td>
                  <td className="p-3 text-right font-mono text-slate-900 font-bold">{report.FuelUsed} L</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${report.TripStatus === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                      {report.TripStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;