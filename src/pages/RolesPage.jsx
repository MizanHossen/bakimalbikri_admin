import { useEffect, useState } from 'react';
import { Plus, Trash2, Shield } from 'lucide-react';
import api from '../services/api';

export default function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newRole, setNewRole] = useState({ name: '', slug: '', description: '' });

  const loadData = async () => {
    const [rRes, pRes] = await Promise.all([
      api.get('/admin/roles'),
      api.get('/admin/permissions'),
    ]);
    const list = rRes.data.data || [];
    setRoles(list);
    setPermissions(pRes.data.data || []);
    if (!selectedRole && list.length > 0) {
      setSelectedRole(list[0]);
    } else if (selectedRole) {
      const updated = list.find((x) => x.id === selectedRole.id);
      if (updated) setSelectedRole(updated);
    }
  };

  useEffect(() => {
    loadData().catch(() => {});
  }, []);

  const togglePermission = async (permKey) => {
    if (!selectedRole) return;
    const current = selectedRole.permissions || [];
    const next = current.includes(permKey)
      ? current.filter((p) => p !== permKey)
      : [...current, permKey];

    setSelectedRole({ ...selectedRole, permissions: next });
    await api.put(`/admin/roles/${selectedRole.id}`, { permissions: next });
    loadData();
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/admin/roles', {
      ...newRole,
      is_staff: true,
      permissions: ['panel.access', 'dashboard.view'],
    });
    setNewRole({ name: '', slug: '', description: '' });
    setShowCreate(false);
    loadData();
  };

  const handleDelete = async (roleId) => {
    await api.delete(`/admin/roles/${roleId}`);
    setSelectedRole(null);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#161B24]">Roles & Permissions</h1>
          <p className="text-sm text-[#4D5563]">
            Manage staff roles and granular module permissions
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex h-10 items-center gap-2 rounded-[10px] bg-[#1B479F] px-4 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Create role
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3">
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={() => setSelectedRole(role)}
              className={`cursor-pointer rounded-2xl border p-4 transition ${
                selectedRole?.id === role.id
                  ? 'border-[#1B479F] bg-[#EEF3FC]'
                  : 'border-[#DDE1E7] bg-white hover:border-[#1B479F]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#1B479F]" />
                  <span className="font-semibold text-[#161B24]">{role.name}</span>
                </div>
                {!role.is_system && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(role.id);
                    }}
                    className="text-[#CE3526] hover:opacity-80"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-1 text-xs text-[#667080]">{role.description}</p>
              <span className="mt-2 inline-block rounded bg-white px-2 py-0.5 text-xs font-medium text-[#1B479F]">
                {(role.permissions || []).length} permissions
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#DDE1E7] bg-white p-6 lg:col-span-2">
          {selectedRole ? (
            <>
              <h2 className="text-lg font-semibold text-[#161B24]">
                Permissions for {selectedRole.name}
              </h2>
              <p className="mb-4 text-xs text-[#667080]">
                Toggle permissions to immediately update access control.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {permissions.map((perm) => {
                  const checked = (selectedRole.permissions || []).includes(perm);
                  return (
                    <label
                      key={perm}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#DDE1E7] p-3 hover:bg-[#F6F7F9]"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePermission(perm)}
                        className="h-4 w-4 accent-[#1B479F]"
                      />
                      <span className="text-sm font-medium text-[#161B24]">{perm}</span>
                    </label>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-sm text-[#667080]">Select a role to configure permissions.</p>
          )}
        </div>
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6"
          >
            <h3 className="text-lg font-semibold">Create new role</h3>
            <input
              placeholder="Role name (e.g. Support)"
              value={newRole.name}
              onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
              className="h-11 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
              required
            />
            <input
              placeholder="Slug (e.g. support)"
              value={newRole.slug}
              onChange={(e) => setNewRole({ ...newRole, slug: e.target.value })}
              className="h-11 w-full rounded-[10px] border border-[#DDE1E7] px-3 text-sm"
              required
            />
            <textarea
              placeholder="Description"
              value={newRole.description}
              onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
              className="w-full rounded-[10px] border border-[#DDE1E7] p-3 text-sm"
              rows={2}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="h-10 rounded-[10px] border border-[#DDE1E7] px-4 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 rounded-[10px] bg-[#1B479F] px-4 text-sm font-semibold text-white"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
