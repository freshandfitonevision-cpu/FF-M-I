import React, { useState } from 'react';
import { UserProfile, Payment } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Wallet, CheckCircle, Plus } from 'lucide-react';

interface FinanceViewProps {
  currentUser: UserProfile;
}

export const FinanceView: React.FC<FinanceViewProps> = ({ currentUser }) => {
  const [payments, setPayments] = useState<Payment[]>(erpService.getPayments());
  const orders = erpService.getOrders();
  const customers = erpService.getCustomers();

  const [showModal, setShowModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.order_id || '');
  const [amount, setAmount] = useState(1000000);
  const [refNum, setRefNum] = useState('FT26' + Math.floor(100000 + Math.random() * 900000));

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const ord = orders.find(o => o.order_id === selectedOrderId);
    if (!ord) return;

    const newPayment: Payment = {
      payment_id: 'pay_' + Date.now(),
      order_id: selectedOrderId,
      amount: Number(amount) || 0,
      currency: 'VND',
      payment_method: 'bank_transfer',
      payment_status: 'confirmed',
      received_at: new Date().toISOString(),
      reference_number: refNum,
      received_by: currentUser.uid,
      provider_name: 'manual'
    };

    erpService.confirmPayment(newPayment, currentUser.uid, currentUser.role);
    setPayments(erpService.getPayments());
    setShowModal(false);
    setAmount(1000000);
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Tài Chính & Xác Nhận Thu Phí</h2>
          <p className="text-xs text-gray-500 mt-1">Kế toán xác nhận giao dịch thanh toán, cập nhật doanh thu thực thu và công nợ</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Ghi Nhận Thanh Toán</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã Giao Dịch</th>
                <th className="p-4">Mã Đơn / Khách Hàng</th>
                <th className="p-4">Số Tiền</th>
                <th className="p-4">Phương Thức</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {payments.map(pay => {
                const ord = orders.find(o => o.order_id === pay.order_id);
                const cust = customers.find(c => c.customer_id === ord?.customer_id);
                return (
                  <tr key={pay.payment_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4 font-bold text-pink-900">{pay.reference_number}</td>
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{ord?.order_code}</div>
                      <div className="text-xs text-gray-400">{cust?.full_name}</div>
                    </td>
                    <td className="p-4 font-extrabold text-emerald-700">{formatCurrency(pay.amount)}</td>
                    <td className="p-4 uppercase text-xs font-semibold text-gray-600">{pay.payment_method}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                        Đã xác nhận
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Ghi Nhận & Xác Nhận Thanh Toán</h3>
            <form onSubmit={handleAddPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn đơn đăng ký</label>
                <select
                  value={selectedOrderId}
                  onChange={e => setSelectedOrderId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {orders.map(o => <option key={o.order_id} value={o.order_id}>{o.order_code} - Còn nợ: {formatCurrency(o.outstanding_amount)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Số tiền thanh toán (VNĐ)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã tham chiếu / Số giao dịch CK</label>
                <input
                  type="text"
                  required
                  value={refNum}
                  onChange={e => setRefNum(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-pink-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md transition"
                >
                  Xác Nhận Thu Tiền
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
