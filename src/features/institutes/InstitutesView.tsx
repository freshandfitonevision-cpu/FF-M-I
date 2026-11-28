import React, { useState } from 'react';
import { Institute } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Building2, Plus, MapPin, Phone } from 'lucide-react';

export const InstitutesView: React.FC = () => {
  const [institutes, setInstitutes] = useState<Institute[]>(erpService.getInstitutes());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Institute>>({
    institute_name: '',
    address: '',
    phone: '',
    contact_person: '',
    institute_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.institute_name) return;
    const newInst: Institute = {
      institute_id: 'inst_' + Date.now(),
      institute_name: form.institute_name,
      address: form.address || '',
      phone: form.phone || '',
      contact_person: form.contact_person || '',
      institute_status: 'active'
    };
    const updated = [newInst, ...institutes];
    erpService.saveInstitutes(updated);
    setInstitutes(updated);
    setShowModal(false);
    setForm({ institute_name: '', address: '', phone: '', contact_person: '', institute_status: 'active' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Các Viện Đào Tạo & Giảng Dạy</h2>
          <p className="text-xs text-gray-500 mt-1">Các Viện trực thuộc phân bổ bác sĩ giảng dạy cho lớp học</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Viện Đào Tạo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {institutes.map(inst => (
          <div key={inst.institute_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
                <Building2 size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">{inst.institute_name}</h3>
                <p className="text-xs text-pink-600 font-medium">Người liên hệ: {inst.contact_person}</p>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500 mt-3">
              <div className="flex items-center space-x-2">
                <MapPin size={14} className="text-pink-500" />
                <span>{inst.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-pink-500" />
                <span>{inst.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Viện Đào Tạo Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên Viện</label>
                <input
                  type="text"
                  required
                  value={form.institute_name}
                  onChange={e => setForm({...form, institute_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Địa chỉ</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={e => setForm({...form, address: e.target.value})}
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
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Người liên hệ</label>
                  <input
                    type="text"
                    value={form.contact_person}
                    onChange={e => setForm({...form, contact_person: e.target.value})}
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
                  Lưu Viện
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
