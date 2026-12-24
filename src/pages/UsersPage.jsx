import { useEffect, useState } from 'react';
import { Search, Ban, CheckCircle } from 'lucide-react';
import api from '../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const load = async () => {
    const [uRes, rRes] = await Promise.all([
      api.get('/admin/users'),
      api.get('/admin/roles'),
    ]);
    setUsers(uRes.data.data || []);
    setRoles(rRes.data.data || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const changeRole = async (userId, roleId) => {
    await api.patch(`/admin/users/${userId}/role`, { roleId });
    load();
  };

  const toggleBlock = async (user) => {
    await api.patch(`/admin/users/${user.id}/block`, { blocked: !user.is_blocked });
    setSelectedUser(null);
    load();
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.phone_or_email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#161B24]">Users</h1>
          <p className="text-sm text-[#4D5563]">Manage buyers, sellers, and staff roles</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-[#667080]" />
          <input
            placeholder="Search name or phone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-[10px] border border-[#DDE1E7] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#1B479F]"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#DDE1E7] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DDE1E7] bg-[#F6F7F9] text-xs font-semibold text-[#667080]">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Account Type</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDE1E7]">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-[#F6F7F9]/60">
                <td className="px-4 py-3 font-semibold text-[#161B24]">{u.name}</td>
                <td className="px-4 py-3">
                  {u.account_type === 'shop' ? (
                    <div>
                      <span className="rounded-md bg-[#FFF8E5] px-2 py-0.5 text-xs font-semibold text-[#8A5700]">
                        Shop
                      </span>
                      {u.shop_name && (
                        <p className="mt-0.5 text-xs text-[#667080]">{u.shop_name}</p>
                      )}
                    </div>
                  ) : (
                    <span className="rounded-md bg-[#EEF3FC] px-2 py-0.5 text-xs font-medium text-[#1B479F]">
                      Personal
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-[#4D5563]">{u.phone_or_email}</td>
                <td className="px-4 py-3">
                  <select
                    value={u.role_id || ''}
                    onChange={(e) => changeRole(u.id, e.target.value)}
                    className="rounded-lg border border-[#DDE1E7] bg-white px-2.5 py-1.5 text-xs font-medium"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3">
                  {u.is_blocked ? (
                    <span className="rounded-md bg-[#FDEEEC] px-2 py-1 text-xs font-medium text-[#CE3526]">
                      Blocked
                    </span>
                  ) : u.is_verified ? (
                    <span className="rounded-md bg-[#E9F7EF] px-2 py-1 text-xs font-medium text-[#15803D]">
                      Verified
                    </span>
                  ) : (
                    <span className="rounded-md bg-[#EEF3FC] px-2 py-1 text-xs font-medium text-[#1B479F]">
                      Active
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setSelectedUser(u)}
                    className="rounded-lg border border-[#DDE1E7] px-3 py-1.5 text-xs font-semibold hover:bg-[#F6F7F9]"
                  >
                    {u.is_blocked ? 'Unblock' : 'Block'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h3 className="text-lg font-semibold text-[#161B24]">
              {selectedUser.is_blocked ? `Unblock ${selectedUser.name}?` : `Block ${selectedUser.name}?`}
            </h3>
            <p className="mt-2 text-sm text-[#4D5563]">
              {selectedUser.is_blocked
                ? 'This user will regain access to post and buy materials.'
                : 'Blocked users cannot log in or create listings.'}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setSelectedUser(null)}
                className="h-10 rounded-[10px] border border-[#DDE1E7] px-4 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => toggleBlock(selectedUser)}
                className={`flex h-10 items-center gap-1.5 rounded-[10px] px-4 text-sm font-semibold text-white ${
                  selectedUser.is_blocked ? 'bg-[#15803D]' : 'bg-[#CE3526]'
                }`}
              >
                {selectedUser.is_blocked ? <CheckCircle className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
                {selectedUser.is_blocked ? 'Unblock' : 'Block user'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
