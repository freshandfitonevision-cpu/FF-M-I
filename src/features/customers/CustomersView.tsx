import React, { useState } from 'react';
import { Customer, UserProfile } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Search, Plus, User, Phone, Mail, MapPin, ArrowRight, CheckCircle, Filter, AlertTriangle, RefreshCw } from 'lucide-react';

interface CustomersViewProps {
  currentUser: UserProfile;
  setActiveTab: (tab: string) => void;
}

export const CustomersView: React.FC<CustomersViewProps> = ({ currentUser, setActiveTab }) => {
  const [customers, setCustomers] = useState<Customer[]>(erpService.getCustomers());
  const [searchTerm, setSearchTerm] = useState('');
  const [needFilter, setNeedFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState<Customer | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  // New customer form state
  const [form, setForm] = useState<Partial<Customer>>({
    full_name: '',
    phone: '',
    email: '',
    date_of_birth: '1995-01-01',
    customer_need: 'weight_loss',
    customer_source: 'facebook',
    campaign_name: 'Chiến dịch Đông 2026',
    assigned_sales_uid: currentUser.uid,
    customer_status: 'new',
    address: 'Hà Nội',
    shipping_address: 'Hà Nội',
    notes: ''
  });

  const handlePhoneChange = (phone: string) => {
    setForm({...form, phone});
    const existing = customers.find(c => c.phone === phone);
    if (existing) {
      setDuplicateWarning(existing);
    } else {
      setDuplicateWarning(null);
    }
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name || !form.phone) {
      alert('Vui lòng nhập họ tên và số điện thoại khách hàng.');
      return;
    }

    const existing = customers.find(c => c.phone === form.phone);
    if (existing && !duplicateWarning) {
      setDuplicateWarning(existing);
      return;
    }

    const newCust: Customer = {
      customer_id: 'cus_' + Date.now(),
      full_name: form.full_name || '',
      phone: form.phone || '',
      email: form.email || '',
      date_of_birth: form.date_of_birth || '1995-01-01',
      customer_need: form.customer_need as any || 'weight_loss',
      customer_source: form.customer_source as any || 'facebook',
      campaign_name: form.campaign_name || 'Mặc định',
      assigned_sales_uid: form.assigned_sales_uid || currentUser.uid,
      customer_status: form.customer_status as any || 'new',
      address: form.address || '',
      shipping_address: form.shipping_address || '',
      notes: form.notes || '',
      is_demo: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    erpService.addCustomer(newCust, currentUser.uid, currentUser.role);
    setCustomers(erpService.getCustomers());
    setShowAddModal(false);
    setDuplicateWarning(null);
    setSuccessMsg('Đã lưu khách hàng thành công vào hệ thống Firebase!');
    setTimeout(() => setSuccessMsg(''), 4000);

    setForm({
      full_name: '',
      phone: '',
      email: '',
      date_of_birth: '1995-01-01',
      customer_need: 'weight_loss',
      customer_source: 'facebook',
      campaign_name: 'Chiến dịch Đông 2026',
      assigned_sales_uid: currentUser.uid,
      customer_status: 'new',
      address: 'Hà Nội',
      shipping_address: 'Hà Nội',
      notes: ''
    });
  };

  const handleTransferDepartment = (cust: Customer) => {
    let targetDept = 'Phòng Tuyển Sinh';
    if (cust.customer_need === 'weight_loss') targetDept = 'Phòng Health Coach';
    else if (cust.customer_need === 'lactation') targetDept = 'Phòng Kích Sữa';

    const updated = { ...cust, customer_status: 'transferred' as const };
    erpService.updateCustomer(updated, currentUser.uid, currentUser.role);
    setCustomers(erpService.getCustomers());
    setSuccessMsg(`Đã chuyển khách hàng ${cust.full_name} sang ${targetDept} thành công!`);
    setSelectedCustomer(null);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const filteredCustomers = customers.filter(c => {
    const matchSearch = c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.phone.includes(searchTerm) || 
                          c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchNeed = needFilter === 'all' || c.customer_need === needFilter;
    const matchStatus = statusFilter === 'all' || c.customer_status === statusFilter;
    const matchSource = sourceFilter === 'all' || c.customer_source === sourceFilter;
    return matchSearch && matchNeed && matchStatus && matchSource;
  });

  const needLabels: Record<string, string> = {
    weight_loss: 'Giảm mỡ',
    nutrition_training: 'Đào tạo dinh dưỡng',
    lactation: 'Kích sữa',
    other: 'Khác'
  };

  const statusLabels: Record<string, string> = {
    new: 'Mới',
    contacted: 'Đã liên hệ',
    registered: 'Đã đăng ký',
    transferred: 'Đã chuyển bộ phận',
    inactive: 'Ngừng hoạt động'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Khách Hàng (Vòng 2)</h2>
          <p className="text-xs text-gray-500 mt-1">Phân luồng khách hàng tự động sang Health Coach, Tuyển Sinh hoặc Kích Sữa</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Khách Hàng</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm font-semibold flex items-center space-x-2">
          <CheckCircle size={18} className="text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-2xl border border-pink-100 shadow-sm flex flex-col lg:flex-row gap-3 items-center justify-between">
        <div className="relative w-full lg:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Tìm theo tên, SĐT, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <select
            value={needFilter}
            onChange={(e) => setNeedFilter(e.target.value)}
            className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700 focus:outline-none"
          >
            <option value="all">Tất cả nhu cầu</option>
            <option value="weight_loss">Giảm mỡ</option>
            <option value="nutrition_training">Đào tạo dinh dưỡng</option>
            <option value="lactation">Kích sữa</option>
            <option value="other">Khác</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700 focus:outline-none"
          >
            <option value="all">Tất cả nguồn</option>
            <option value="facebook">Facebook</option>
            <option value="tiktok">TikTok</option>
            <option value="zalo">Zalo</option>
            <option value="website">Website</option>
            <option value="referral">Giới thiệu</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700 focus:outline-none"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="new">Mới</option>
            <option value="contacted">Đã liên hệ</option>
            <option value="registered">Đã đăng ký</option>
            <option value="transferred">Đã chuyển bộ phận</option>
          </select>
        </div>
      </div>

      {/* Customers Table / Cards */}
      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã KH & Họ Tên</th>
                <th className="p-4">Số Điện Thoại</th>
                <th className="p-4">Nhu Cầu</th>
                <th className="p-4">Nguồn</th>
                <th className="p-4">Trạng Thái</th>
                <th className="p-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400">
                    Chưa có khách hàng nào phù hợp bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map(cust => (
                  <tr key={cust.customer_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{cust.full_name}</div>
                      <div className="text-xs text-gray-400 font-mono">ID: {cust.customer_id}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-700 flex items-center space-x-1">
                        <Phone size={14} className="text-pink-500" />
                        <span>{cust.phone}</span>
                      </div>
                      <div className="text-xs text-gray-400">{cust.email || 'Không có email'}</div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-pink-100 text-pink-800 rounded-full text-xs font-semibold">
                        {needLabels[cust.customer_need] || cust.customer_need}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-xs text-gray-600 font-medium uppercase bg-gray-100 px-2 py-0.5 rounded">
                        {cust.customer_source}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        cust.customer_status === 'registered' ? 'bg-emerald-100 text-emerald-800' :
                        cust.customer_status === 'new' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {statusLabels[cust.customer_status] || cust.customer_status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedCustomer(cust)}
                        className="px-3 py-1.5 bg-pink-50 text-pink-700 hover:bg-pink-100 rounded-lg text-xs font-bold transition"
                      >
                        Chi Tiết
                      </button>
                      <button
                        onClick={() => setActiveTab('sales')}
                        className="px-3 py-1.5 bg-pink-600 text-white hover:bg-pink-700 rounded-lg text-xs font-bold transition inline-flex items-center space-x-1"
                      >
                        <span>Tạo Đơn</span>
                        <ArrowRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-pink-100 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Khách Hàng Mới</h3>

            {duplicateWarning && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start space-x-2 text-xs text-amber-800">
                <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Cảnh báo trùng số điện thoại!</p>
                  <p>Số điện thoại này đã tồn tại trong hồ sơ của khách hàng: <strong>{duplicateWarning.full_name}</strong> (Mã: {duplicateWarning.customer_id}).</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSaveCustomer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Họ và tên</label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={e => setForm({...form, full_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  placeholder="Ví dụ: Nguyễn Thị Hoa"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Số điện thoại</label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={e => handlePhoneChange(e.target.value)}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                    placeholder="0901234567"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                    placeholder="email@gmail.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nhu cầu dịch vụ</label>
                  <select
                    value={form.customer_need}
                    onChange={e => setForm({...form, customer_need: e.target.value as any})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    <option value="weight_loss">Giảm mỡ (Health Coach)</option>
                    <option value="nutrition_training">Đào tạo dinh dưỡng (Tuyển Sinh)</option>
                    <option value="lactation">Kích sữa (Phòng Kích Sữa)</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nguồn khách hàng</label>
                  <select
                    value={form.customer_source}
                    onChange={e => setForm({...form, customer_source: e.target.value as any})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    <option value="facebook">Facebook</option>
                    <option value="tiktok">TikTok</option>
                    <option value="zalo">Zalo</option>
                    <option value="website">Website</option>
                    <option value="referral">Giới thiệu</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Địa chỉ nhận giấy tờ / giao hàng</label>
                <input
                  type="text"
                  value={form.shipping_address}
                  onChange={e => setForm({...form, shipping_address: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  placeholder="Số nhà, đường, quận huyện, tỉnh thành"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Ghi chú tư vấn</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm({...form, notes: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  rows={3}
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-pink-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md transition"
                >
                  Lưu Khách Hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail & Transfer Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-2">Chi Tiết Khách Hàng & Chuyển Bộ Phận</h3>
            <p className="text-xs text-pink-600 mb-4 font-mono">ID: {selectedCustomer.customer_id}</p>
            <div className="space-y-3 text-sm">
              <div className="bg-pink-50/50 p-3 rounded-xl">
                <p className="text-xs font-bold text-gray-500">Họ tên</p>
                <p className="font-bold text-gray-900">{selectedCustomer.full_name}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-pink-50/50 p-3 rounded-xl">
                  <p className="text-xs font-bold text-gray-500">Điện thoại</p>
                  <p className="font-bold text-gray-900">{selectedCustomer.phone}</p>
                </div>
                <div className="bg-pink-50/50 p-3 rounded-xl">
                  <p className="text-xs font-bold text-gray-500">Nhu cầu</p>
                  <p className="font-bold text-pink-800">{needLabels[selectedCustomer.customer_need]}</p>
                </div>
              </div>
              <div className="bg-pink-50/50 p-3 rounded-xl">
                <p className="text-xs font-bold text-gray-500">Địa chỉ nhận giấy tờ</p>
                <p className="font-bold text-gray-900">{selectedCustomer.shipping_address || selectedCustomer.address}</p>
              </div>
              <div className="bg-pink-50/50 p-3 rounded-xl">
                <p className="text-xs font-bold text-gray-500">Ghi chú</p>
                <p className="text-gray-800">{selectedCustomer.notes || 'Không có ghi chú'}</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-pink-100">
              <button
                onClick={() => handleTransferDepartment(selectedCustomer)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md transition flex items-center space-x-1.5"
              >
                <RefreshCw size={14} />
                <span>Chuyển Đúng Bộ Phận Phụ Trách</span>
              </button>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold text-gray-700 transition"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
