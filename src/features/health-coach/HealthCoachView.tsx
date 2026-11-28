import React, { useState } from 'react';
import { HealthCoach } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { HeartPulse, Plus, Phone } from 'lucide-react';

export const HealthCoachView: React.FC = () => {
  const [coaches, setCoaches] = useState<HealthCoach[]>(erpService.getHealthCoaches());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<HealthCoach>>({
    full_name: '',
    phone: '',
    coach_level: 'senior',
    coach_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name) return;
    const newCoach: HealthCoach = {
      coach_id: 'coach_' + Date.now(),
      employee_id: 'emp_999',
      full_name: form.full_name,
      phone: form.phone || '',
      coach_level: form.coach_level as any || 'senior',
      coach_status: 'active'
    };
    const updated = [newCoach, ...coaches];
    erpService.saveHealthCoaches(updated);
    setCoaches(updated);
    setShowModal(false);
    setForm({ full_name: '', phone: '', coach_level: 'senior', coach_status: 'active' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Phòng Health Coach (Chăm Sóc Giảm Mỡ)</h2>
          <p className="text-xs text-gray-500 mt-1">Đội ngũ huấn luyện viên đồng hành 1-1 cùng khách hàng giảm mỡ</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Health Coach</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {coaches.map(coach => (
          <div key={coach.coach_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
                <HeartPulse size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">{coach.full_name}</h3>
                <span className="text-xs text-pink-600 font-semibold bg-pink-50 px-2 py-0.5 rounded uppercase">
                  Cấp độ: {coach.coach_level}
                </span>
              </div>
            </div>
            <div className="space-y-1 text-xs text-gray-500 mt-3 pt-3 border-t border-pink-50 flex items-center space-x-2">
              <Phone size={14} className="text-pink-500" />
              <span>{coach.phone}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Health Coach Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Họ và tên HLV</label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={e => setForm({...form, full_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Số điện thoại</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={e => setForm({...form, phone: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Cấp độ</label>
                <select
                  value={form.coach_level}
                  onChange={e => setForm({...form, coach_level: e.target.value as any})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  <option value="junior">Junior</option>
                  <option value="senior">Senior</option>
                  <option value="expert">Expert</option>
                </select>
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
                  Lưu Health Coach
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
