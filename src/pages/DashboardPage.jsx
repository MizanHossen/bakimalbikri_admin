import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Package, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import api from '../services/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ totalUsers: 0, activeListings: 0, totalOrders: 0 });
  const [listings, setListings] = useState([]);
  const [verifications, setVerifications] = useState([]);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data)).catch(() => {});
    api.get('/admin/listings').then((r) => setListings(r.data.data || [])).catch(() => {});
    api.get('/admin/verifications').then((r) => setVerifications(r.data.data || [])).catch(() => {});
  }, []);

  const kpis = [
    { label: 'Total users', value: stats.totalUsers, icon: Users, color: 'bg-[#EEF3FC] text-[#1B479F]' },
    { label: 'Active listings', value: stats.activeListings, icon: Package, color: 'bg-[#FFF8E5] text-[#8A5700]' },
    { label: 'Total orders', value: stats.totalOrders, icon: ShoppingBag, color: 'bg-[#E9F7EF] text-[#15803D]' },
    { label: 'Pending verifications', value: verifications.length, icon: ShieldCheck, color: 'bg-[#FDEEEC] text-[#CE3526]' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#161B24]">Dashboard</h1>
        <p className="text-sm text-[#4D5563]">Overview of BakiMalBikri marketplace activity</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#DDE1E7] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#667080]">{kpi.label}</span>
                <div className={`rounded-[10px] p-2 ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-[#161B24]">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#161B24]">Recent listings</h2>
            <Link to="/listings" className="flex items-center gap-1 text-sm font-semibold text-[#1B479F]">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-[#DDE1E7]">
            {listings.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-[#161B24]">{item.title}</p>
                  <p className="text-xs text-[#667080]">
                    {item.category} · {item.area} · {item.seller_name}
                  </p>
                </div>
                <span className="font-bold text-[#1B479F]">৳ {item.price}</span>
              </div>
            ))}
            {listings.length === 0 && (
              <p className="py-6 text-center text-sm text-[#667080]">No listings yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#161B24]">Verification requests</h2>
            <Link to="/verifications" className="flex items-center gap-1 text-sm font-semibold text-[#1B479F]">
              Review <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-[#DDE1E7]">
            {verifications.slice(0, 5).map((u) => (
              <div key={u.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-[#161B24]">{u.name}</p>
                  <p className="text-xs text-[#667080]">NID: {u.nid_number || 'N/A'}</p>
                </div>
                <span className="rounded-md bg-[#FFF8E5] px-2 py-1 text-xs font-medium text-[#8A5700]">
                  Pending
                </span>
              </div>
            ))}
            {verifications.length === 0 && (
              <p className="py-6 text-center text-sm text-[#667080]">All verifications caught up.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
