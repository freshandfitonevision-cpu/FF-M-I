import React, { useState } from 'react';
import { DebtInstallment } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { CreditCard, Clock } from 'lucide-react';

export const DebtView: React.FC = () => {
  const [debts, setDebts] = useState<DebtInstallment[]>(erpService.getDebtInstallments());
  const customers = erpService.getCustomers();

  const formatCurrency = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Công Nợ Học Phí</h2>
        <p className="text-xs text-gray-500 mt-1">Theo dõi các khoản học phí chưa đóng đủ. Học viên chưa đóng đủ tiền vẫn được phép vào lớp học bình thường.</p>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Khách Hàng / Học Viên</th>
                <th className="p-4">Số Tiền Còn Nợ</th>
                <th className="p-4">Hạn Thanh Toán</th>
                <th className="p-4">Trạng Thái</th>
                <th className="p-4 text-right">Nhắc Nợ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {debts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Không có khoản công nợ nào quá hạn.</td>
                </tr>
              ) : (
                debts.map(d => {
                  const cust = customers.find(c => c.customer_id === d.customer_id);
                  return (
                    <tr key={d.installment_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4">
                        <div className="font-bold text-gray-800">{cust?.full_name}</div>
                        <div className="text-xs text-gray-400">{cust?.phone}</div>
                      </td>
                      <td className="p-4 font-extrabold text-rose-600">{formatCurrency(d.amount_due - d.amount_paid)}</td>
                      <td className="p-4 text-gray-600">{d.due_date}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold">
                          Chưa đóng đủ (Vẫn được học)
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="px-3 py-1.5 bg-pink-50 text-pink-700 hover:bg-pink-100 rounded-lg text-xs font-bold transition">
                          Gửi Nhắc Nhở
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
