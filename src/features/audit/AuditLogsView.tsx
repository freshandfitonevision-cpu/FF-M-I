import React, { useState } from 'react';
import { AuditLog } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { History, Shield } from 'lucide-react';

export const AuditLogsView: React.FC = () => {
  const [logs] = useState<AuditLog[]>(erpService.getAuditLogs());

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Nhật Ký Hoạt Động & Kiểm Sát Thay Đổi (Audit Logs)</h2>
        <p className="text-xs text-gray-500 mt-1">Lưu vết mọi thao tác chỉnh sửa thông tin quan trọng trong hệ thống</p>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Thời Gian</th>
                <th className="p-4">Hành Động / Vai Trò</th>
                <th className="p-4">Collection / Bản Ghi</th>
                <th className="p-4">Lý Do / Nội Dung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {logs.map(log => (
                <tr key={log.log_id} className="hover:bg-pink-50/30 transition">
                  <td className="p-4 text-xs text-gray-500">{new Date(log.created_at).toLocaleString('vi-VN')}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold uppercase">
                      {log.action}
                    </span>
                    <div className="text-xs text-gray-400 mt-1">{log.actor_role}</div>
                  </td>
                  <td className="p-4 font-mono text-xs text-gray-700">{log.collection_name} / {log.document_id}</td>
                  <td className="p-4 font-semibold text-gray-800">{log.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
