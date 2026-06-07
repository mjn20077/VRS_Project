import { useState, useEffect } from "react";
import axios from "axios";

// Configure axios instance defaults
axios.defaults.withCredentials = true;

function Reports() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePeriod, setActivePeriod] = useState("all"); 

  useEffect(() => {
    fetchComprehensiveReports();
  }, [activePeriod]); 

  const fetchComprehensiveReports = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/comprehensive?period=${activePeriod}`);
      setReportData(res.data);
      setUnauthorized(false);
      setLoading(false);
    } catch (err) {
      console.error("Failed to compile target data matrix", err);
      // If backend throws 403 Forbidden, catch it here
      if (err.response?.status === 403) {
        setUnauthorized(true);
      }
      setLoading(false);
    }
  };

  // Safe search block conditional filter
  const filteredData = reportData.filter(item => 
    item.customer_fullname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customer_national_id?.includes(searchTerm) ||
    item.vehicle_brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = filteredData.reduce((sum, item) => sum + parseFloat(item.return_fee || 0), 0);

  // INTERACTION SYSTEM CHECKPOINT: Render dynamic block if Agent is blocked
  if (unauthorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-2xl border border-red-100 shadow-sm p-8 text-center animate-fadeIn">
        <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-4 border border-red-100">
          🚫
        </div>
        <h3 className="text-base font-black text-slate-800 uppercase tracking-wider">Access Denied</h3>
        <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
          Full Administrative privileges are required to view the VRS Financial Matrix and Comprehensive Ledgers. Your Agent tier session is restricted from this vector.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Controller Layout Block */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm print:hidden">
        
        {/* Search Field */}
        <div className="relative flex-1 max-w-md">
          <input 
            type="text" 
            placeholder="Filter by Customer, ID Number, or Vehicle Brand..." 
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-3 text-slate-400 text-xs">🔍</span>
        </div>

        {/* Daily, Weekly, Monthly Filter Tab Group */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/60 self-start lg:self-auto">
          {["all", "daily", "weekly", "monthly"].map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-4 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                activePeriod === period 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Global Financial Metrics & Actions */}
        <div className="flex items-center justify-between lg:justify-end gap-6">
          <div className="text-left lg:text-right">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Aggregate Revenue</p>
            <p className="text-base font-black text-slate-900">{totalRevenue.toLocaleString()} RWF</p>
          </div>
          <button 
            onClick={() => window.print()} 
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-slate-900/10 flex items-center gap-2"
          >
            🖨️ Print VRS PDF Reports 
          </button>
        </div>
      </div>

      {/* Main Report Document Sheet */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50/70 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
              {activePeriod === "all" ? "Comprehensive Master" : `${activePeriod}`} Rental Ledger
            </h3>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">System Audit Reporting Engine — Real-time Instance</p>
          </div>
          <span className="text-[10px] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full font-bold text-blue-700 uppercase tracking-wider">
            Active Records: {filteredData.length} Logs
          </span>
        </div>

        {/* Dense 13-Column Scrolling Matrix */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center min-h-[250px]">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">
                Refreshing Context Streams...
              </div>
            </div>
          ) : (
            <table className="w-full text-left text-[11px] whitespace-nowrap border-collapse">
              <thead className="bg-slate-100/80 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3 pl-6">Customer Details</th>
                  <th className="p-3">National ID</th>
                  <th className="p-3">Vehicle Description</th>
                  <th className="p-3">Type & Year</th>
                  <th className="p-3 text-center">Reservation Date</th>
                  <th className="p-3 text-center">Rental Start</th>
                  <th className="p-3 text-center">Rental End</th>
                  <th className="p-3 text-center">Booking Status</th>
                  <th className="p-3 text-center">Dispatch Date</th>
                  <th className="p-3 text-center">Rental Status</th>
                  <th className="p-3 text-right pr-6">Return Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredData.map((report, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-3 pl-6 font-bold text-slate-900">{report.customer_fullname || "N/A"}</td>
                    <td className="p-3 font-mono text-slate-500 tracking-tight">{report.customer_national_id || "N/A"}</td>
                    <td className="p-3">
                      <span className="font-semibold text-slate-800">{report.vehicle_brand || "Unknown"}</span> 
                      {report.vehicle_model && (
                        <>
                          <span className="text-slate-400 mx-1">/</span> 
                          <span className="text-slate-600">{report.vehicle_model}</span>
                        </>
                      )}
                    </td>
                    <td className="p-3 font-mono text-slate-500">
                      {report.vehicle_type || "—"} 
                      {report.vehicle_year && (
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-sans ml-1">
                          {report.vehicle_year}
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-center font-mono text-slate-400">
                      {report.reservation_date ? report.reservation_date.split("T")[0] : "—"}
                    </td>
                    <td className="p-3 text-center font-mono text-emerald-600 font-semibold">
                      {report.rental_start ? report.rental_start.split("T")[0] : "—"}
                    </td>
                    <td className="p-3 text-center font-mono text-red-500 font-semibold">
                      {report.rental_end ? report.rental_end.split("T")[0] : "—"}
                    </td>
                    <td className="p-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded font-sans text-[9px] font-bold uppercase tracking-wider border ${
                        report.reservation_status === 'Confirmed' || report.reservation_status === 'Completed'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                        report.reservation_status === 'Cancelled' 
                          ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                      }`}>
                        {report.reservation_status || 'Pending'}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono text-slate-500">
                      {report.rental_date ? report.rental_date.split("T")[0] : "Not Dispatched"}
                    </td>
                    <td className="p-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full font-sans text-[9px] font-black uppercase tracking-widest ${
                        report.rental_status === 'Active' ? 'bg-blue-600 text-white' :
                        report.rental_status === 'Returned' ? 'bg-slate-200 text-slate-700' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {report.rental_status || 'Not Started'}
                      </span>
                    </td>
                    <td className="p-3 text-right pr-6 font-mono font-bold text-slate-900 text-xs">
                      {Number(report.return_fee || 0).toLocaleString()} RWF
                    </td>
                  </tr>
                ))}

                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan="11" className="p-12 text-center text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                      No matching records found inside this log parameter context.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;