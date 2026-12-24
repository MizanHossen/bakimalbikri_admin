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
  const [form, setForm] = useState({
    serviceFeeEnabled: false,
    serviceFeePercent: 2,
    feeBearer: 'buyer',
    sslcommerzEnabled: true,
    cashEnabled: true,
    personalCommissionPercent: 2,
    shopCommissionPercent: 5,
    leadUnlockFeeBdt: 20,
    featuredListingFeeBdt: 100,
    shopMonthlyFeeBdt: 500,
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((r) => setForm((prev) => ({ ...prev, ...r.data })))
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await api.put('/admin/settings', form);
      setSavedMsg('Platform fee & payment settings saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#161B24]">Settings</h1>

      <form onSubmit={handleSave} className="rounded-2xl border border-[#DDE1E7] bg-white p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#DDE1E7] pb-4">
          <div>
            <p className="font-semibold text-[#161B24]">Platform Service Fee</p>
            <p className="text-xs text-[#667080]">
              Turn service charge ON or OFF anytime (e.g. 2 Tk per 100 Tk)
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={form.serviceFeeEnabled}
              onChange={(e) =>
                setForm({ ...form, serviceFeeEnabled: e.target.checked })
              }
              className="h-4 w-4 accent-[#1B479F]"
            />
            {form.serviceFeeEnabled ? 'Enabled' : 'Disabled (Free)'}
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Service Fee (%)
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              max="50"
              value={form.serviceFeePercent}
              onChange={(e) =>
                setForm({ ...form, serviceFeePercent: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Fee Paid By
            </label>
            <select
              value={form.feeBearer}
              onChange={(e) => setForm({ ...form, feeBearer: e.target.value })}
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] bg-white px-3 text-sm"
            >
              <option value="buyer">Buyer (Added at checkout)</option>
              <option value="seller">Seller (Deducted / Wallet due)</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Personal User Commission (%)
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              max="50"
              value={form.personalCommissionPercent}
              onChange={(e) =>
                setForm({ ...form, personalCommissionPercent: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Shop / Dealer Commission (%)
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              max="50"
              value={form.shopCommissionPercent}
              onChange={(e) =>
                setForm({ ...form, shopCommissionPercent: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Lead / Phone Unlock Fee (৳)
            </label>
            <input
              type="number"
              min="0"
              value={form.leadUnlockFeeBdt}
              onChange={(e) =>
                setForm({ ...form, leadUnlockFeeBdt: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Featured / Boost Listing Fee (৳)
            </label>
            <input
              type="number"
              min="0"
              value={form.featuredListingFeeBdt}
              onChange={(e) =>
                setForm({ ...form, featuredListingFeeBdt: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161B24]">
              Shop Monthly Subscription (৳)
            </label>
            <input
              type="number"
              min="0"
              value={form.shopMonthlyFeeBdt}
              onChange={(e) =>
                setForm({ ...form, shopMonthlyFeeBdt: Number(e.target.value) })
              }
              className="h-10 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
            />
          </div>
        </div>

        <div className="space-y-2 border-t border-[#DDE1E7] pt-4">
          <p className="text-sm font-semibold text-[#161B24]">Payment Methods</p>
          <div className="flex flex-wrap gap-6 text-sm">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.sslcommerzEnabled}
                onChange={(e) =>
                  setForm({ ...form, sslcommerzEnabled: e.target.checked })
                }
                className="h-4 w-4 accent-[#1B479F]"
              />
              SSLCommerz (bKash / Nagad / Card)
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.cashEnabled}
                onChange={(e) =>
                  setForm({ ...form, cashEnabled: e.target.checked })
                }
                className="h-4 w-4 accent-[#1B479F]"
              />
              Cash on Delivery / Pickup
            </label>
          </div>
        </div>

        {savedMsg && (
          <p className="rounded-lg bg-[#E9F7EF] px-3 py-2 text-sm text-[#15803D]">
            {savedMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="h-10 rounded-[10px] bg-[#1B479F] px-5 text-sm font-semibold text-white hover:bg-[#153982] disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      <div className="rounded-2xl border border-[#DDE1E7] bg-white p-6 space-y-3">
        <p className="text-sm font-semibold">API Endpoint</p>
        <p className="rounded-lg bg-[#F6F7F9] px-3 py-2 text-sm text-[#4D5563]">
          {import.meta.env.VITE_API_BASE_URL || 'https://bakimalbackend.flutterdeveloper.xyz/api/v1'}
        </p>
      </div>
    </div>
  );
}
