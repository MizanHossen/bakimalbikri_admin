import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import api from '../services/api';

export default function VerificationsPage() {
  const [items, setItems] = useState([]);

  const load = () => {
    api.get('/admin/verifications').then((r) => setItems(r.data.data || [])).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const decide = async (id, status) => {
    await api.patch(`/admin/verifications/${id}`, { status });
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#161B24]">Verification requests</h1>
        <p className="text-sm text-[#4D5563]">Review seller NID and trade license submissions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((req) => (
          <div key={req.id} className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-[#161B24]">{req.name}</h3>
                <p className="text-xs text-[#667080]">{req.phone_or_email}</p>
                <p className="mt-2 text-sm text-[#4D5563]">
                  NID / License: <span className="font-semibold">{req.nid_number}</span>
                </p>
              </div>
              <span className="rounded-md bg-[#FFF8E5] px-2 py-1 text-xs font-medium text-[#8A5700]">
                Pending
              </span>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => decide(req.id, 'approved')}
                className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#15803D] text-xs font-semibold text-white"
              >
                <Check className="h-4 w-4" /> Approve
              </button>
              <button
                onClick={() => decide(req.id, 'rejected')}
                className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#CE3526] text-xs font-semibold text-white"
              >
                <X className="h-4 w-4" /> Reject
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="rounded-2xl border border-[#DDE1E7] bg-white p-8 text-center text-sm text-[#667080] md:col-span-2">
            No pending verification requests.
          </div>
        )}
      </div>
    </div>
  );
}
