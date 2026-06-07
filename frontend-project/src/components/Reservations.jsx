import { useState, useEffect } from "react";
import axios from "axios";

// Configure axios instance defaults for session handling
axios.defaults.withCredentials = true;

function Reservations({ currentUser }) {
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ 
    CustomerID: "", 
    VehicleID: "", 
    StartDate: "", 
    EndDate: "", 
    RentalDate: "", 
    ReturnDate: "", 
    RentalFee: "", 
    ReservationalStatus: "Pending", 
    RentalStatus: "Not Started" 
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchReservations(); }, []);

  const fetchReservations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reservations");
      setReservations(res.data);
    } catch (err) { console.error("Error fetching reservations"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      ProcessedByUserID: currentUser?.UserID || 1, // Auto-inject the active logger ID
      RentalDate: form.RentalDate || null,
      ReturnDate: form.ReturnDate || null
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/reservations/${editingId}`, payload);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/reservations", payload);
      }
      setForm({ CustomerID: "", VehicleID: "", StartDate: "", EndDate: "", RentalDate: "", ReturnDate: "", RentalFee: "", ReservationalStatus: "Pending", RentalStatus: "Not Started" });
      fetchReservations();
    } catch (err) { 
      alert(err.response?.data?.message || "Execution structural logic error."); 
    }
  };

  const handleEdit = (r) => {
    setEditingId(r.ReservationID);
    setForm({
      CustomerID: r.CustomerID,
      VehicleID: r.VehicleID,
      StartDate: r.StartDate.split("T")[0],
      EndDate: r.EndDate.split("T")[0],
      RentalDate: r.RentalDate ? r.RentalDate.split("T")[0] : "",
      ReturnDate: r.ReturnDate ? r.ReturnDate.split("T")[0] : "",
      RentalFee: r.RentalFee,
      ReservationalStatus: r.ReservationalStatus,
      RentalStatus: r.RentalStatus
    });
  };

  // CORE SECURITY VECTOR: Handle reservation purge (Admin Only)
  const handleDelete = async (id) => {
    if (confirm(`Are you sure you want to purge Reservation RES-${id} permanently?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/reservations/${id}`);
        fetchReservations();
      } catch (err) {
        alert(err.response?.data?.message || "Delete action blocked on active logs.");
      }
    }
  };

  // Filter matrix context based on query
  const filteredReservations = reservations.filter(r => 
    r.ReservationID.toString().includes(searchTerm) ||
    r.CustomerID.toString().includes(searchTerm) ||
    r.VehicleID.toString().includes(searchTerm)
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      {/* 1. Form Engine Layout */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
          {editingId ? "✍️ Modify Booking Sequence" : "📋 Booking Instance Entry"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Customer ID Mapping</label>
              <input type="number" placeholder="1" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.CustomerID} onChange={e => setForm({...form, CustomerID: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Vehicle ID Mapping</label>
              <input type="number" placeholder="3" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.VehicleID} onChange={e => setForm({...form, VehicleID: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Booking Start</label>
              <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.StartDate} onChange={e => setForm({...form, StartDate: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Booking End</label>
              <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.EndDate} onChange={e => setForm({...form, EndDate: e.target.value})} />
            </div>
          </div>
          
          {editingId && (
            <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 rounded-xl border border-slate-150">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-0.5">Dispatch Date</label>
                <input type="date" className="w-full px-2 py-1 rounded-lg border border-slate-200 text-[11px]" value={form.RentalDate} onChange={e => setForm({...form, RentalDate: e.target.value})} />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-0.5">Return Date</label>
                <input type="date" className="w-full px-2 py-1 rounded-lg border border-slate-200 text-[11px]" value={form.ReturnDate} onChange={e => setForm({...form, ReturnDate: e.target.value})} />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Rental Fee Settled (RWF)</label>
            <input type="number" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.RentalFee} onChange={e => setForm({...form, RentalFee: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Approval Status</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white font-semibold" value={form.ReservationalStatus} onChange={e => setForm({...form, ReservationalStatus: e.target.value})}>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Rental State</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white font-semibold" value={form.RentalStatus} onChange={e => setForm({...form, RentalStatus: e.target.value})}>
                <option value="Not Started">Not Started</option>
                <option value="Active">Active</option>
                <option value="Returned">Returned</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm">
            {editingId ? "Save Operational Changes" : "Instantiate Core Reservation"}
          </button>
        </form>
      </div>

      {/* 2. Data Table Layout */}
      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Filter ledger by Reservation ID, Customer ID, or Vehicle ID..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">Reservation ID</th>
                <th className="p-3">Customer | Vehicle ID</th>
                <th className="p-3">Fee Log</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {filteredReservations.map(r => (
                <tr key={r.ReservationID} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-3 font-bold text-blue-600">RES-{r.ReservationID}</td>
                  <td className="p-3 font-medium text-slate-700">Cust: #{r.CustomerID} | Veh: #{r.VehicleID}</td>
                  <td className="p-3 text-slate-900 font-bold">{Number(r.RentalFee).toLocaleString()} RWF</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      r.ReservationalStatus === 'Confirmed' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 
                      r.ReservationalStatus === 'Cancelled' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                      {r.ReservationalStatus}
                    </span>
                  </td>
                  <td className="p-3 text-center space-x-3">
                    <button onClick={() => handleEdit(r)} className="text-blue-600 font-sans hover:underline font-semibold">Edit</button>
                    
                    {/* Hano: Button ya Gufuta ihabwa Admin gusa ku muryango */}
                    {currentUser?.Role === 'Admin' && (
                      <button onClick={() => handleDelete(r.ReservationID)} className="text-red-600 font-sans hover:underline font-semibold">Delete</button>
                    )}
                  </td>
                </tr>
              ))}
              
              {filteredReservations.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-xs font-bold text-slate-400 uppercase tracking-widest font-sans bg-slate-50/40">
                    No matching reservation records.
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

export default Reservations;