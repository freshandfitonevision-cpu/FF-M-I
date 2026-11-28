import React, { useState } from 'react';
import { SyncLog } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { RefreshCw } from 'lucide-react';

export const SyncLogsView: React.FC = () => {
  const [logs] = useState<SyncLog[]>(erpService.getSyncLogs());

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Nhật Ký Đồng Bộ Google Sheets</h2>
        <p className="text-xs text-gray-500 mt-1">Lịch sử yêu cầu đồng bộ và xuất dữ liệu giữa Firebase và Google Sheets</p>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Thời Gian</th>
                <th className="p-4">Chiều Đồng Bộ</th>
                <th className="p-4">Bản Ghi / Sheet</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-400">Chưa có nhật ký đồng bộ nào. Hãy bấm kiểm tra kết nối hoặc xuất báo cáo.</td>
                </tr>
              ) : (
                logs.map(log => (
                  <tr key={log.sync_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4 text-xs text-gray-500">{new Date(log.started_at).toLocaleString('vi-VN')}</td>
                    <td className="p-4 uppercase text-xs font-bold text-pink-900">{log.direction}</td>
                    <td className="p-4 font-mono text-xs text-gray-700">{log.collection_name} / {log.sheet_name}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                        Thành công
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
