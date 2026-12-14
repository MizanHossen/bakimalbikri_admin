import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import api from '../services/api';

export function OrdersPage() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    api.get('/admin/orders').then((r) => setOrders(r.data.data || [])).catch(() => {});
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Orders</h1>
      <div className="overflow-x-auto rounded-2xl border border-[#DDE1E7] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DDE1E7] bg-[#F6F7F9] text-xs font-semibold text-[#667080]">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Listing</th>
              <th className="px-4 py-3">Buyer</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Offer</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDE1E7]">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-semibold">{o.id}</td>
                <td className="px-4 py-3">{o.listing_title}</td>
                <td className="px-4 py-3">{o.buyer_name}</td>
                <td className="px-4 py-3">{o.seller_name}</td>
                <td className="px-4 py-3 font-bold text-[#1B479F]">৳ {o.offer_price}</td>
                <td className="px-4 py-3">{o.status}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[#667080]">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    api.get('/admin/reviews').then((r) => setReviews(r.data.data || [])).catch(() => {});
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Reviews</h1>
      <div className="space-y-3">
        {reviews.map((rev) => (
          <div key={rev.id} className="rounded-2xl border border-[#DDE1E7] bg-white p-4">
            <p className="font-semibold">{rev.reviewer_name} → {rev.seller_name} ({rev.rating}★)</p>
            <p className="mt-1 text-sm text-[#4D5563]">{rev.comment}</p>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="rounded-2xl border border-[#DDE1E7] bg-white p-8 text-center text-sm text-[#667080]">
            No reviews yet.
          </div>
        )}
      </div>
    </div>
  );
}

export function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');

  const load = () => {
    api.get('/categories').then((r) => setCategories(r.data.data || [])).catch(() => {});
  };
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post('/admin/categories', { name, nameBn });
    setName('');
    setNameBn('');
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Categories</h1>
      <form onSubmit={handleAdd} className="flex flex-wrap gap-3 rounded-2xl border border-[#DDE1E7] bg-white p-4">
        <input
          placeholder="Category name (English)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-10 flex-1 rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
          required
        />
        <input
          placeholder="Bangla name"
          value={nameBn}
          onChange={(e) => setNameBn(e.target.value)}
          className="h-10 flex-1 rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
        />
        <button type="submit" className="flex h-10 items-center gap-1.5 rounded-[10px] bg-[#1B479F] px-4 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Add category
        </button>
      </form>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <div key={c.id} className="rounded-2xl border border-[#DDE1E7] bg-white p-4">
            <p className="font-semibold text-[#161B24]">{c.name}</p>
            <p className="text-sm text-[#667080]">{c.name_bn}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatisticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Statistics</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
          <p className="text-sm text-[#667080]">Top Category</p>
          <p className="mt-2 text-2xl font-bold text-[#1B479F]">Bricks & Steel Rods</p>
        </div>
        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
          <p className="text-sm text-[#667080]">Top Area</p>
          <p className="mt-2 text-2xl font-bold text-[#161B24]">Mirpur & Pallabi</p>
        </div>
        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
          <p className="text-sm text-[#667080]">Avg. Savings</p>
          <p className="mt-2 text-2xl font-bold text-[#15803D]">22% vs Retail</p>
        </div>
      </div>
    </div>
  );
}

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Settings</h1>
      <div className="rounded-2xl border border-[#DDE1E7] bg-white p-6 space-y-3">
        <p className="text-sm font-semibold">API Endpoint</p>
        <p className="rounded-lg bg-[#F6F7F9] px-3 py-2 text-sm text-[#4D5563]">
          {import.meta.env.VITE_API_BASE_URL || 'https://bakimalbackend.flutterdeveloper.xyz/api/v1'}
        </p>
      </div>
    </div>
  );
}
