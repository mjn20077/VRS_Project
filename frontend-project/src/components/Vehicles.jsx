import { useState, useEffect } from "react";
import axios from "axios";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ VehicleCode: "", PlateNumber: "", VehicleType: "", Brand: "", Capacity: "", Status: "", PurchaseDate: "" });

  useEffect(() => { fetchVehicles(); }, []);

  const fetchVehicles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/vehicles");
      setVehicles(res.data);
    } catch (err) { console.error("Error fetching vehicles"); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/vehicles", form);
      setForm({ VehicleCode: "", PlateNumber: "", VehicleType: "", Brand: "", Capacity: "", Status: "", PurchaseDate: "" });
      fetchVehicles();
    } catch (err) {
      alert("Error logging vehicle configuration.");
    }
  };

  const filteredVehicles = vehicles.filter(v => 
    v.VehicleCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.PlateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.Brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-slate-800 mb-4 uppercase tracking-wider">
          📋 Vehicle Registry Form
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Vehicle Asset Code</label>
            <input type="text" placeholder="VH001" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.VehicleCode} onChange={e => setForm({...form, VehicleCode: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Plate Registration</label>
              <input type="text" placeholder="RAB123A" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono" required value={form.PlateNumber} onChange={e => setForm({...form, PlateNumber: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Vehicle Type</label>
              <input type="text" placeholder="Truck/Bus" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.VehicleType} onChange={e => setForm({...form, VehicleType: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Brand / Make</label>
              <input type="text" placeholder="Volvo" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Brand} onChange={e => setForm({...form, Brand: e.target.value})} />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Load Volume Limits</label>
              <input type="text" placeholder="10 Tons" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.Capacity} onChange={e => setForm({...form, Capacity: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Operational Status</label>
            <select className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white" required value={form.Status} onChange={e => setForm({...form, Status: e.target.value})}>
              <option value="">Select status...</option>
              <option value="Available">Available</option>
              <option value="In-Service">In-Service</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">Purchase Timeline Date</label>
            <input type="date" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs" required value={form.PurchaseDate} onChange={e => setForm({...form, PurchaseDate: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition">
            Commit Fleet Asset Entry
          </button>
        </form>
      </div>

      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input type="text" placeholder="🔍 Search vehicles by Code, Plate, or Brand..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
              <tr>
                <th className="p-3">Asset Code</th>
                <th className="p-3">Plate Code</th>
                <th className="p-3">Classification</th>
                <th className="p-3">Capacity Parameters</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVehicles.map(v => (
                <tr key={v.VehicleCode} className="hover:bg-slate-50/50">
                  <td className="p-3 font-mono font-bold text-slate-600">{v.VehicleCode}</td>
                  <td className="p-3 font-mono font-bold text-indigo-600">{v.PlateNumber}</td>
                  <td className="p-3 font-medium text-slate-700">{v.Brand} {v.VehicleType}</td>
                  <td className="p-3 text-slate-600">{v.Capacity}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase ${v.Status === 'Available' ? 'bg-emerald-50 text-emerald-700':'bg-amber-50 text-amber-700'}`}>{v.Status}</span>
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

export default Vehicles;