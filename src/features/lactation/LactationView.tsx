import React from 'react';
import { Milk, CheckCircle2, User } from 'lucide-react';
import { erpService } from '../../services/erpService';

export const LactationView: React.FC = () => {
  const customers = erpService.getCustomers().filter(c => c.customer_need === 'lactation');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Phòng Kích Sữa & Chăm Sóc Mẹ Bé</h2>
        <p className="text-xs text-gray-500 mt-1">Quản lý khách hàng đăng ký dịch vụ kích sữa và thông tắc tia sữa khoa học</p>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Khách Hàng</th>
                <th className="p-4">Điện Thoại</th>
                <th className="p-4">Địa Chỉ</th>
                <th className="p-4">Ghi Chú Tư Vấn</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Chưa có khách hàng kích sữa nào.</td>
                </tr>
              ) : (
                customers.map(c => (
                  <tr key={c.customer_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4 font-bold text-gray-800">{c.full_name}</td>
                    <td className="p-4 text-gray-600">{c.phone}</td>
                    <td className="p-4 text-gray-600">{c.address}</td>
                    <td className="p-4 text-gray-500">{c.notes}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-pink-100 text-pink-800 rounded-full text-xs font-semibold">
                        Đang chăm sóc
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
