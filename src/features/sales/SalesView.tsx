import React, { useState } from 'react';
import { UserProfile, Order, OrderItem, Customer } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { ShoppingCart, Plus, CheckCircle, Clock, FileText, User } from 'lucide-react';

interface SalesViewProps {
  currentUser: UserProfile;
}

export const SalesView: React.FC<SalesViewProps> = ({ currentUser }) => {
  const [orders, setOrders] = useState<Order[]>(erpService.getOrders());
  const [orderItems] = useState<OrderItem[]>(erpService.getOrderItems());
  const customers = erpService.getCustomers();
  const courses = erpService.getCourses();
  const servicePackages = erpService.getServicePackages();

  const [showNewOrder, setShowNewOrder] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.customer_id || '');
  const [selectedProductId, setSelectedProductId] = useState(courses[0]?.course_id || '');
  const [productType, setProductType] = useState<'course' | 'weight_loss' | 'lactation'>('course');
  const [discount, setDiscount] = useState<number>(0);
  const [amountPaid, setAmountPaid] = useState<number>(0);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find(c => c.customer_id === selectedCustomerId);
    if (!cust) {
      alert('Vui lòng chọn khách hàng.');
      return;
    }

    let unitPrice = 4500000;
    let productName = 'Khóa học Dinh Dưỡng';
    if (productType === 'course') {
      const c = courses.find(x => x.course_id === selectedProductId);
      if (c) {
        unitPrice = c.default_tuition;
        productName = c.course_name;
      }
    } else {
      const p = servicePackages.find(x => x.service_package_id === selectedProductId);
      if (p) {
        unitPrice = p.price;
        productName = p.package_name;
      }
    }

    const subtotal = unitPrice;
    const totalAmount = Math.max(0, subtotal - discount);
    const outstandingAmount = Math.max(0, totalAmount - amountPaid);

    const newOrderId = 'ord_' + Date.now();
    const newOrder: Order = {
      order_id: newOrderId,
      order_code: 'FF2026' + Math.floor(1000 + Math.random() * 9000),
      customer_id: selectedCustomerId,
      sales_uid: currentUser.uid,
      order_status: 'confirmed',
      currency: 'VND',
      subtotal,
      discount_amount: discount,
      total_amount: totalAmount,
      amount_paid: amountPaid,
      outstanding_amount: outstandingAmount,
      sold_at: new Date().toISOString(),
      is_demo: false,
      created_at: new Date().toISOString()
    };

    const newItem: OrderItem = {
      order_item_id: 'item_' + Date.now(),
      order_id: newOrderId,
      product_type: productType,
      product_id: selectedProductId,
      product_name_snapshot: productName,
      quantity: 1,
      unit_price: unitPrice,
      line_total: totalAmount
    };

    erpService.createOrder(newOrder, [newItem], currentUser.uid, currentUser.role);
    setOrders(erpService.getOrders());
    setShowNewOrder(false);
    setDiscount(0);
    setAmountPaid(0);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Bán Hàng & Đơn Đăng Ký</h2>
          <p className="text-xs text-gray-500 mt-1">Tạo đơn hàng khóa học và gói giảm mỡ, theo dõi thanh toán và công nợ</p>
        </div>
        <button
          onClick={() => setShowNewOrder(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Đơn Hàng Mới</span>
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã Đơn / Ngày</th>
                <th className="p-4">Khách Hàng</th>
                <th className="p-4">Tổng Tiền</th>
                <th className="p-4">Đã Thu</th>
                <th className="p-4">Còn Nợ</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">Chưa có đơn đăng ký nào.</td>
                </tr>
              ) : (
                orders.map(ord => {
                  const cust = customers.find(c => c.customer_id === ord.customer_id);
                  return (
                    <tr key={ord.order_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4">
                        <div className="font-bold text-pink-900">{ord.order_code}</div>
                        <div className="text-xs text-gray-400">{new Date(ord.sold_at).toLocaleDateString('vi-VN')}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-gray-800">{cust?.full_name || 'Khách lẻ'}</div>
                        <div className="text-xs text-gray-400">{cust?.phone}</div>
                      </td>
                      <td className="p-4 font-bold text-gray-900">{formatCurrency(ord.total_amount)}</td>
                      <td className="p-4 font-bold text-emerald-600">{formatCurrency(ord.amount_paid)}</td>
                      <td className="p-4 font-bold text-rose-600">{formatCurrency(ord.outstanding_amount)}</td>
                      <td className="p-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          ord.outstanding_amount === 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.outstanding_amount === 0 ? 'Đã đóng đủ' : 'Còn công nợ'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Order Modal */}
      {showNewOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Đơn Đăng Ký Khóa Học / Giảm Mỡ</h3>
            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Khách hàng</label>
                <select
                  value={selectedCustomerId}
                  onChange={e => setSelectedCustomerId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {customers.map(c => (
                    <option key={c.customer_id} value={c.customer_id}>{c.full_name} - {c.phone}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Loại sản phẩm</label>
                  <select
                    value={productType}
                    onChange={e => {
                      const t = e.target.value as any;
                      setProductType(t);
                      if (t === 'course') setSelectedProductId(courses[0]?.course_id || '');
                      else setSelectedProductId(servicePackages[0]?.service_package_id || '');
                    }}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    <option value="course">Khóa học dinh dưỡng</option>
                    <option value="weight_loss">Gói giảm mỡ</option>
                    <option value="lactation">Dịch vụ kích sữa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Sản phẩm cụ thể</label>
                  <select
                    value={selectedProductId}
                    onChange={e => setSelectedProductId(e.target.value)}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    {productType === 'course' ? (
                      courses.map(co => <option key={co.course_id} value={co.course_id}>{co.course_name} ({formatCurrency(co.default_tuition)})</option>)
                    ) : (
                      servicePackages.map(pkg => <option key={pkg.service_package_id} value={pkg.service_package_id}>{pkg.package_name} ({formatCurrency(pkg.price)})</option>)
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Giảm giá (VNĐ)</label>
                  <input
                    type="number"
                    value={discount}
                    onChange={e => setDiscount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Thanh toán ngay (VNĐ)</label>
                  <input
                    type="number"
                    value={amountPaid}
                    onChange={e => setAmountPaid(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-pink-100">
                <button
                  type="button"
                  onClick={() => setShowNewOrder(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md transition"
                >
                  Lưu Đơn Hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
