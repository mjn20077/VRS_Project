import { useState, useEffect } from "react";
import axios from "axios";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ TripID: "", DriverID: "", VehicleCode: "", DepartureLocation: "", Destination: "", DepartureDate: "", ReturnDate: "", FuelUsed: "", TripStatus: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchTrips(); }, []);

  const fetchTrips = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/trips");
      setTrips(res.data);
    } catch (err) { console.error("Error fetching trips"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/trips/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/api/trips", form);
      }
      setEditingId(null);
      setForm({ TripID: "", DriverID: "", VehicleCode: "", DepartureLocation: "", Destination: "", DepartureDate: "", ReturnDate: "", FuelUsed: "", TripStatus: "" });
      fetchTrips();
    } catch (err) {
      alert("Error processing transaction logs. Verify mapping criteria.");
    }
  };

  const handleEdit = (t) => {
    setEditingId(t.TripID);
    setForm({
      ...t,
      DepartureDate: t.DepartureDate.split("T")[0],
      ReturnDate: t.ReturnDate ? t.ReturnDate.split("T")[0] : ""
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Confirm structural removal of this trip record?")) {
      try {
        await axios.delete(`http://localhost:5000/api/trips/${id}`);
        fetchTrips();
      } catch (err) { alert("Delete sequence blocked."); }
    }
  };

  const filteredTrips = trips.filter(t => 
    t.TripID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.DriverID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.VehicleCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
          {editingId ? "✍️ Modify Dispatch Record" : "📋 New Trip Dispatch Form"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Trip Transaction ID</label>
            <input type="text" disabled={!!editingId} placeholder="TR001" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.TripID} onChange={e => setForm({...form, TripID: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Driver ID Code</label>
              <input type="text" placeholder="DR001" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.DriverID} onChange={e => setForm({...form, DriverID: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Vehicle Asset Code</label>
              <input type="text" placeholder="VH001" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.VehicleCode} onChange={e => setForm({...form, VehicleCode: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Departure Point</label>
              <input type="text" placeholder="Kigali" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.DepartureLocation} onChange={e => setForm({...form, DepartureLocation: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Destination Point</label>
              <input type="text" placeholder="Rubavu" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Destination} onChange={e => setForm({...form, Destination: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Departure Timeline</label>
              <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.DepartureDate} onChange={e => setForm({...form, DepartureDate: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Return Timeline</label>
              <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" value={form.ReturnDate} onChange={e => setForm({...form, ReturnDate: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Fuel Used (Liters)</label>
              <input type="number" step="0.01" placeholder="45.5" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.FuelUsed} onChange={e => setForm({...form, FuelUsed: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Trip Status</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" required value={form.TripStatus} onChange={e => setForm({...form, TripStatus: e.target.value})}>
                <option value="">Select...</option>
                <option value="Pending">Pending</option>
                <option value="En-Route">En-Route</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">Commit Operational Log</button>
          {editingId && <button type="button" className="w-full bg-slate-100 text-slate-600 text-xs py-1.5 rounded-xl text-center mt-1" onClick={() => { setEditingId(null); setForm({ TripID: "", DriverID: "", VehicleCode: "", DepartureLocation: "", Destination: "", DepartureDate: "", ReturnDate: "", FuelUsed: "", TripStatus: "" }); }}>Cancel Operations</button>}
        </form>
      </div>

      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Search trips by ID, Driver, or Vehicle..." className="text-xs  w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">Trip ID</th>
                <th className="p-3">Links Map</th>
                <th className="p-3">Route Vector</th>
                <th className="p-3">Fuel / Dates</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTrips.map(t => (
                <tr key={t.TripID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-mono font-bold text-slate-700">{t.TripID}</td>
                  <td className="p-3 font-mono text-[11px]">
                    Driver: <span className="text-blue-600 font-bold">{t.DriverID}</span> <br/>
                    Asset: <span className="text-indigo-600 font-bold">{t.VehicleCode}</span>
                  </td>
                  <td className="p-3 font-medium text-slate-800">{t.DepartureLocation} ➔ {t.Destination}</td>
                  <td className="p-3">
                    <span className="text-slate-400">Out:</span> {t.DepartureDate.split("T")[0]} <br/>
                    <span className="font-semibold text-slate-600">{t.FuelUsed} Liters Used</span>
                  </td>
                  <td className="p-3 text-center whitespace-nowrap">
                    <button onClick={() => handleEdit(t)} className="text-amber-600 font-bold hover:underline mr-3">Update</button>
                    <button onClick={() => handleDelete(t.TripID)} className="text-red-500 font-bold hover:underline">Delete</button>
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

export default Trips;