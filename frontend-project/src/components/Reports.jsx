import { useState, useEffect } from "react";
import axios from "axios";

// Configure axios instance defaults
axios.defaults.withCredentials = true;

function Reports() {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchComprehensiveReports();
  }, []);

  const fetchComprehensiveReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reports/comprehensive");
      setReportData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to compile target data matrix", err);
      setLoading(false);
    }
  };

  // Filter functionality across names, national IDs, or plate codes
  const filteredData = reportData.filter(item => 
    item.customer_fullname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.customer_national_id?.includes(searchTerm) ||
    item.vehicle_brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = filteredData.reduce((sum, item) => sum + parseFloat(item.return_fee || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Assembling Data Matrix...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search & Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm print:hidden">
        <input 
          type="text" 
          placeholder="🔍 Filter by Customer Name, National ID, or Vehicle Brand..." 
          className="w-full sm:max-w-md px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Filtered Revenue</p>
            <p className="text-sm font-black text-slate-800">{totalRevenue.toLocaleString()} RWF</p>
          </div>
          <button 
            onClick={() => window.print()} 
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-slate-900/10"
          >
            🖨️ Export System PDF
          </button>
        </div>
      </div>

      {/* Main Report Document Sheet */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50/70 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Comprehensive Master Rental Ledger</h3>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">System Audit Reporting Engine — Real-time Instance</p>
          </div>
          <span className="text-[10px] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full font-bold text-blue-700 uppercase tracking-wider">
            Active Dataset: {filteredData.length} Logs
          </span>
        </div>

        {/* Dense 13-Column Responsive Scrolling Matrix */}
        <div className="overflow-x-auto">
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
                  {/* 1. Customer Fullname */}
                  <td className="p-3 pl-6 font-bold text-slate-900">{report.customer_fullname}</td>
                  
                  {/* 2. Customer National ID */}
                  <td className="p-3 font-mono text-slate-500 tracking-tight">{report.customer_national_id}</td>
                  
                  {/* 3 & 4. Vehicle Brand & Model */}
                  <td className="p-3">
                    <span className="font-semibold text-slate-800">{report.vehicle_brand}</span> 
                    <span className="text-slate-400 mx-1">/</span> 
                    <span className="text-slate-600">{report.vehicle_model}</span>
                  </td>
                  
                  {/* 5 & 6. Year & Vehicle Type */}
                  <td className="p-3 font-mono text-slate-500">
                    {report.vehicle_type} <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-sans ml-1">{report.vehicle_year}</span>
                  </td>
                  
                  {/* 7. Reservation Date */}
                  <td className="p-3 text-center font-mono text-slate-500">
                    {report.reservation_date ? report.reservation_date.split("T")[0] : "—"}
                  </td>
                  
                  {/* 8. Rental Start */}
                  <td className="p-3 text-center font-mono text-emerald-600 font-semibold">
                    {report.rental_start ? report.rental_start.split("T")[0] : "—"}
                  </td>
                  
                  {/* 9. Rental End Dates */}
                  <td className="p-3 text-center font-mono text-red-600 font-semibold">
                    {report.rental_end ? report.rental_end.split("T")[0] : "—"}
                  </td>
                  
                  {/* 10. Reservation Status */}
                  <td className="p-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded font-sans text-[9px] font-bold uppercase tracking-wider border ${
                      report.reservation_status === 'Confirmed' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                      report.reservation_status === 'Cancelled' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                      {report.reservation_status || 'Pending'}
                    </span>
                  </td>
                  
                  {/* 11. Rental Date */}
                  <td className="p-3 text-center font-mono text-slate-500">
                    {report.rental_date ? report.rental_date.split("T")[0] : "Not Dispatched"}
                  </td>

                  {/* 12. Rental Status */}
                  <td className="p-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full font-sans text-[9px] font-black uppercase tracking-widest ${
                      report.rental_status === 'Active' ? 'bg-blue-600 text-white' :
                      report.rental_status === 'Returned' ? 'bg-slate-200 text-slate-700' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {report.rental_status || 'Not Started'}
                    </span>
                  </td>
                  
                  {/* 13. Return Fee */}
                  <td className="p-3 text-right pr-6 font-mono font-bold text-slate-900 text-xs">
                    {Number(report.return_fee).toLocaleString()} RWF
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="11" className="p-8 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                    No active match sequences found inside local cluster matrix.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;