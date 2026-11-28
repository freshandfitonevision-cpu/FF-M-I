import React, { useState } from 'react';
import { ClassEntity, UserProfile } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { GraduationCap, Plus, Calendar, MapPin, Users } from 'lucide-react';

interface ClassesViewProps {
  currentUser: UserProfile;
}

export const ClassesView: React.FC<ClassesViewProps> = ({ currentUser }) => {
  const [classes, setClasses] = useState<ClassEntity[]>(erpService.getClasses());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<ClassEntity>>({
    class_code: 'K21-DD',
    class_name: '',
    class_type: 'nutrition_training',
    start_date: '2026-12-15',
    end_date: '2027-03-15',
    capacity: 100,
    location: 'Cơ sở Hà Nội & Zoom',
    class_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.class_name) return;
    const newClass: ClassEntity = {
      class_id: 'class_' + Date.now(),
      class_code: form.class_code || 'K21',
      class_name: form.class_name,
      class_type: form.class_type as any || 'nutrition_training',
      start_date: form.start_date || '2026-12-15',
      end_date: form.end_date || '2027-03-15',
      capacity: Number(form.capacity) || 100,
      enrolled_count: 0,
      class_status: 'active',
      admission_manager_uid: currentUser.uid,
      health_coach_manager_uid: currentUser.uid,
      location: form.location || 'Online',
      is_demo: false
    };

    erpService.addClass(newClass, currentUser.uid, currentUser.role);
    setClasses(erpService.getClasses());
    setShowModal(false);
    setForm({ class_code: 'K21-DD', class_name: '', class_type: 'nutrition_training', start_date: '2026-12-15', end_date: '2027-03-15', capacity: 100, location: 'Cơ sở Hà Nội & Zoom', class_status: 'active' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Lớp Học Dinh Dưỡng & Giảm Mỡ</h2>
          <p className="text-xs text-gray-500 mt-1">Mỗi lớp có sức chứa tối đa 100 học viên và quản lý mã học viên riêng từ 001 đến 100</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Lớp Học Mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {classes.map(cls => (
          <div key={cls.class_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                  {cls.class_code}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  {cls.class_status === 'active' ? 'Đang hoạt động' : 'Kế hoạch'}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{cls.class_name}</h3>
              <div className="space-y-1.5 text-xs text-gray-500 mt-3">
                <div className="flex items-center space-x-2">
                  <Calendar size={14} className="text-pink-500" />
                  <span>{cls.start_date} đến {cls.end_date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={14} className="text-pink-500" />
                  <span>{cls.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-pink-50 flex items-center justify-between">
              <div className="flex items-center space-x-1 text-xs font-semibold text-gray-600">
                <Users size={14} className="text-pink-500" />
                <span>Sĩ số: {cls.enrolled_count} / {cls.capacity}</span>
              </div>
              <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-lg">
                Mã 001 - {cls.capacity}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Lớp Học Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã lớp</label>
                <input
                  type="text"
                  required
                  value={form.class_code}
                  onChange={e => setForm({...form, class_code: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên lớp học</label>
                <input
                  type="text"
                  required
                  value={form.class_name}
                  onChange={e => setForm({...form, class_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Sức chứa (tối đa 100)</label>
                  <input
                    type="number"
                    max={100}
                    min={10}
                    value={form.capacity}
                    onChange={e => setForm({...form, capacity: Number(e.target.value)})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Loại lớp</label>
                  <select
                    value={form.class_type}
                    onChange={e => setForm({...form, class_type: e.target.value as any})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    <option value="nutrition_training">Đào tạo dinh dưỡng</option>
                    <option value="weight_loss">Giảm mỡ</option>
                    <option value="lactation">Kích sữa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Địa điểm / Hình thức</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={e => setForm({...form, location: e.target.value})}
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
                  Lưu Lớp Học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
