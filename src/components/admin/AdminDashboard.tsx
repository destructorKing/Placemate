import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Lock, Activity, FileText } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState([
    { id: 'u-1', email: 'alex.student@university.edu', name: 'Alex Rivera', role: 'STUDENT', active: true },
    { id: 'u-2', email: 'recruiter@google.com', name: 'Sarah Chen (Google)', role: 'COMPANY', active: true },
    { id: 'u-3', email: 'tp_officer@university.edu', name: 'Dr. Marcus Vance', role: 'OFFICER', active: true },
    { id: 'u-4', email: 'admin@university.edu', name: 'System Admin', role: 'ADMIN', active: true },
  ]);

  const toggleUserActive = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const auditLogs = [
    { id: 'log-101', user: 'admin@university.edu', action: 'ROLE_MODIFICATION', target: 'u-3', time: '2026-08-07T20:15:00', ip: '192.168.1.45' },
    { id: 'log-102', user: 'recruiter@google.com', action: 'CREATE_DRIVE', target: 'drv-101', time: '2026-08-07T18:30:00', ip: '10.0.4.12' },
    { id: 'log-103', user: 'alex.student@university.edu', action: 'APPLY_DRIVE', target: 'drv-101', time: '2026-08-07T19:05:00', ip: '172.16.0.8' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#18181b] border border-[#27272a] p-6 rounded-2xl shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-[#bef264]" />
            <h1 className="text-xl font-bold text-[#fafafa]">System Administration & Governance</h1>
          </div>
          <p className="text-xs text-[#a1a1aa] font-mono mt-1">Manage RBAC roles, user statuses, security filters, and audit trail logs.</p>
        </div>
      </div>

      {/* User Governance Table */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
          <UserCheck className="w-4 h-4 text-[#bef264]" />
          <span>Registered Users & Role Management</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#a1a1aa] font-sans">
            <thead className="bg-[#09090b] uppercase font-mono text-[#71717a] text-[10px] border-b border-[#27272a]">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Assigned Role</th>
                <th className="p-3">Account Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272a]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#09090b]/50">
                  <td className="p-3 font-semibold text-[#fafafa]">{user.name}</td>
                  <td className="p-3 font-mono text-[#a1a1aa]">{user.email}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-[#3f6212]/20 text-[#bef264] border border-[#3f6212]/50 font-mono font-semibold text-[10px]">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-3 font-mono">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${user.active ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30' : 'bg-rose-950 text-rose-400'}`}>
                      {user.active ? 'ACTIVE' : 'SUSPENDED'}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => toggleUserActive(user.id)}
                      className="px-2.5 py-1 bg-[#09090b] hover:bg-[#27272a] text-[#fafafa] rounded border border-[#27272a] transition-all text-[11px] font-mono cursor-pointer"
                    >
                      {user.active ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Logs */}
      <div className="bg-[#18181b] rounded-2xl border border-[#27272a] p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-[#fafafa] flex items-center space-x-2 border-b border-[#27272a] pb-3">
          <Activity className="w-4 h-4 text-[#bef264]" />
          <span>System Audit Log Trail</span>
        </h2>

        <div className="space-y-2 font-mono text-xs">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 bg-[#09090b] rounded-xl border border-[#27272a] flex items-center justify-between">
              <div>
                <span className="text-[#bef264] font-bold">[{log.action}]</span> <span className="text-[#fafafa]">{log.user}</span> → target: <span className="text-[#a1a1aa]">{log.target}</span>
              </div>
              <div className="text-[11px] text-[#71717a]">
                {new Date(log.time).toLocaleTimeString()} • IP: {log.ip}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
