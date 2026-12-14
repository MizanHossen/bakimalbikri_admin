import { useEffect, useState } from 'react';
import { EyeOff, Eye } from 'lucide-react';
import api from '../services/api';

export default function ListingsPage() {
  const [listings, setListings] = useState([]);

  const load = () => {
    api.get('/admin/listings').then((r) => setListings(r.data.data || [])).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (item) => {
    const next = item.status === 'Hidden' ? 'Active' : 'Hidden';
    await api.patch(`/admin/listings/${item.id}/moderate`, { status: next });
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#161B24]">Listings</h1>
        <p className="text-sm text-[#4D5563]">Moderate leftover material posts across the platform</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#DDE1E7] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DDE1E7] bg-[#F6F7F9] text-xs font-semibold text-[#667080]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDE1E7]">
            {listings.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-semibold text-[#161B24]">{item.title}</td>
                <td className="px-4 py-3 text-[#4D5563]">{item.category}</td>
                <td className="px-4 py-3 font-bold text-[#1B479F]">৳ {item.price}</td>
                <td className="px-4 py-3 text-[#4D5563]">{item.seller_name}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-medium ${
                      item.status === 'Active'
                        ? 'bg-[#E9F7EF] text-[#15803D]'
                        : 'bg-[#FDEEEC] text-[#CE3526]'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => toggleStatus(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DDE1E7] px-3 py-1.5 text-xs font-semibold hover:bg-[#F6F7F9]"
                  >
                    {item.status === 'Hidden' ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {item.status === 'Hidden' ? 'Restore' : 'Hide'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
