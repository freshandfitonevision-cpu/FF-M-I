import React, { useState } from 'react';
import { Doctor } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Stethoscope, Plus, Phone, Mail } from 'lucide-react';

export const DoctorsView: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>(erpService.getDoctors());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Doctor>>({
    full_name: '',
    phone: '',
    email: '',
    specialty: 'Dinh dưỡng lâm sàng',
    doctor_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name) return;
    const newDoc: Doctor = {
      doctor_id: 'doc_' + Date.now(),
      full_name: form.full_name,
      phone: form.phone || '',
      email: form.email || '',
      specialty: form.specialty || 'Dinh dưỡng',
      doctor_status: 'active'
    };
    const updated = [newDoc, ...doctors];
    erpService.saveDoctors(updated);
    setDoctors(updated);
    setShowModal(false);
    setForm({ full_name: '', phone: '', email: '', specialty: 'Dinh dưỡng lâm sàng', doctor_status: 'active' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Bác Sĩ & Chuyên Gia Y Khoa</h2>
          <p className="text-xs text-gray-500 mt-1">Đội ngũ bác sĩ trực thuộc các viện giảng dạy khóa học dinh dưỡng</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Bác Sĩ</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {doctors.map(doc => (
          <div key={doc.doctor_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
                <Stethoscope size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">{doc.full_name}</h3>
                <span className="text-xs text-pink-600 font-semibold bg-pink-50 px-2 py-0.5 rounded">
                  {doc.specialty}
                </span>
              </div>
            </div>
            <div className="space-y-1 text-xs text-gray-500 mt-3 pt-3 border-t border-pink-50">
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-pink-500" />
                <span>{doc.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} className="text-pink-500" />
                <span>{doc.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Bác Sĩ Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Họ và tên bác sĩ</label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={e => setForm({...form, full_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chuyên môn</label>
                <input
                  type="text"
                  value={form.specialty}
                  onChange={e => setForm({...form, specialty: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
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
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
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
                  Lưu Bác Sĩ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
