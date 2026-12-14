import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get('/admin/reports').then((r) => setReports(r.data.data || [])).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#161B24]">Reports</h1>
        <p className="text-sm text-[#4D5563]">Flagged listings reported by buyers and sellers</p>
      </div>
      <div className="space-y-3">
        {reports.map((r) => (
          <div key={r.id} className="rounded-2xl border border-[#DDE1E7] bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#161B24]">{r.listing_title}</h3>
              <span className="rounded-md bg-[#FDEEEC] px-2 py-1 text-xs font-medium text-[#CE3526]">
                {r.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#4D5563]">{r.reason}</p>
            {r.details && <p className="mt-1 text-xs text-[#667080]">{r.details}</p>}
          </div>
        ))}
        {reports.length === 0 && (
          <div className="rounded-2xl border border-[#DDE1E7] bg-white p-8 text-center text-sm text-[#667080]">
            No reports submitted yet.
          </div>
        )}
      </div>
    </div>
  );
}
