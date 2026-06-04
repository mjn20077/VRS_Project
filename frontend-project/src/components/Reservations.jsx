import { useState, useEffect } from "react";
import axios from "axios";

function Reservations({ currentUser }) {
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ CustomerID: "", VehicleID: "", StartDate: "", EndDate: "", RentalDate: "", ReturnDate: "", RentalFee: "", ReservationalStatus: "Pending", RentalStatus: "Not Started" });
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
      ProcessedByUserID: currentUser?.UserID || 1, // Koresha id y'twinjiye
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
    } catch (err) { alert("Execution structural logic error."); }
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

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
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
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Rental Fee Settled</label>
            <input type="number" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.RentalFee} onChange={e => setForm({...form, RentalFee: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Approval Status</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" value={form.ReservationalStatus} onChange={e => setForm({...form, ReservationalStatus: e.target.value})}>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Rental State</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" value={form.RentalStatus} onChange={e => setForm({...form, RentalStatus: e.target.value})}>
                <option value="Not Started">Not Started</option>
                <option value="Active">Active</option>
                <option value="Returned">Returned</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">
            Execute Reservation Update
          </button>
        </form>
      </div>

      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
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
              {reservations.map(r => (
                <tr key={r.ReservationID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-blue-600">RES-{r.ReservationID}</td>
                  <td className="p-3 font-medium text-slate-700">Cust: #{r.CustomerID} | Veh: #{r.VehicleID}</td>
                  <td className="p-3 text-slate-900 font-bold">{Number(r.RentalFee).toLocaleString()} RWF</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${r.ReservationalStatus === 'Confirmed' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                      {r.ReservationalStatus}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <button onClick={() => handleEdit(r)} className="text-blue-600 font-sans hover:underline">Edit</button>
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

export default Reservations;