import { useState, useEffect } from "react";
import axios from "axios";

function Vehicles({ currentUser }) {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ PlateNumber: "", Brand: "", Model: "", Year: "", VehicleType: "", PurchasePrice: "", Status: "Available" });
  const [editingId, setEditingId] = useState(null);

  const isAdmin = currentUser?.Role === 'Admin';

  useEffect(() => { fetchVehicles(); }, []);

  const fetchVehicles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/vehicles", { withCredentials: true });
      setVehicles(res.data);
    } catch (err) { console.error("Error fetching fleet"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAdmin) return alert("Unauthorized action.");
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/vehicles/${editingId}`, form, { withCredentials: true });
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/vehicles", form, { withCredentials: true });
      }
      setForm({ PlateNumber: "", Brand: "", Model: "", Year: "", VehicleType: "", PurchasePrice: "", Status: "Available" });
      fetchVehicles();
    } catch (err) { alert("Error updating fleet record."); }
  };

  const handleEdit = (v) => {
    if (!isAdmin) return;
    setEditingId(v.VehicleID);
    setForm({ PlateNumber: v.PlateNumber, Brand: v.Brand, Model: v.Model, Year: v.Year, VehicleType: v.VehicleType, PurchasePrice: v.PurchasePrice, Status: v.Status });
  };

  const handleDelete = async (id) => {
    if (!isAdmin) return;
    if (confirm("Purge vehicle from track index?")) {
      try {
        await axios.delete(`http://localhost:5000/api/vehicles/${id}`, { withCredentials: true });
        fetchVehicles();
      } catch (err) { alert("Asset linked to live records."); }
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      
      {/* 1. FORM DISPLAY CONTROL ENGINE (ADMIN ONLY) */}
      {isAdmin && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
            {editingId ? "✍️ Update Asset Registry" : "🚗 Vehicle Fleet Form"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Plate Number</label>
              <input type="text" placeholder="RRA 123A" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs uppercase" required value={form.PlateNumber} onChange={e => setForm({...form, PlateNumber: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Brand</label>
                <input type="text" placeholder="Toyota" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Brand} onChange={e => setForm({...form, Brand: e.target.value})} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Model</label>
                <input type="text" placeholder="RAV4" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Model} onChange={e => setForm({...form, Model: e.target.value})} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Year</label>
                <input type="number" placeholder="2022" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Year} onChange={e => setForm({...form, Year: e.target.value})} />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Type</label>
                <input type="text" placeholder="SUV" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.VehicleType} onChange={e => setForm({...form, VehicleType: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Purchase Price (RWF)</label>
              <input type="number" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.PurchasePrice} onChange={e => setForm({...form, PurchasePrice: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Operational Status</label>
              <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" value={form.Status} onChange={e => setForm({...form, Status: e.target.value})}>
                <option value="Available">Available</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">
              Save Asset Log
            </button>
          </form>
        </div>
      )}

      {/* 2. FLEET INVENTORY TABLE DISPLAY (DYNAMIC SPAN LAYOUT) */}
      <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${isAdmin ? "xl:col-span-2" : "xl:col-span-3"}`}>
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Search vehicles by Plate..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">Plate Code</th>
                <th className="p-3">Description</th>
                <th className="p-3">Price Status</th>
                {isAdmin && <th className="p-3 text-center">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicles.filter(v => v.PlateNumber.toLowerCase().includes(searchTerm.toLowerCase())).map(v => (
                <tr key={v.VehicleID} className="hover:bg-slate-50/50">
                  <td className="p-3 font-mono font-bold text-indigo-600">{v.PlateNumber}</td>
                  <td className="p-3 font-semibold text-slate-700">{v.Brand} {v.Model} <span className="text-[10px] text-slate-400 font-normal">({v.VehicleType} - {v.Year})</span></td>
                  <td className="p-3 font-mono">{Number(v.PurchasePrice).toLocaleString()} RWF <br/><span className={`text-[10px] font-bold uppercase ${v.Status === 'Available' ? 'text-emerald-600' : 'text-amber-500'}`}>{v.Status}</span></td>
                  
                  {/* ACTIONS RENDERING BLOCK (ADMIN ONLY) */}
                  {isAdmin && (
                    <td className="p-3 text-center space-x-2">
                      <button onClick={() => handleEdit(v)} className="text-blue-600 hover:underline">Edit</button>
                      <button onClick={() => handleDelete(v.VehicleID)} className="text-red-600 hover:underline">Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Vehicles;