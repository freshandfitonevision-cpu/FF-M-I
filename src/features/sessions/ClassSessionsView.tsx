import React, { useState } from 'react';
import { ClassSession } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Calendar, Plus, Clock, MapPin } from 'lucide-react';

export const ClassSessionsView: React.FC = () => {
  const [sessions, setSessions] = useState<ClassSession[]>(erpService.getClassSessions());
  const classes = erpService.getClasses();
  const institutes = erpService.getInstitutes();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<ClassSession>>({
    class_id: classes[0]?.class_id || '',
    session_number: 1,
    session_title: '',
    start_at: '2026-12-01T09:00',
    end_at: '2026-12-01T11:30',
    institute_id: institutes[0]?.institute_id || '',
    location: 'Zoom Room',
    session_status: 'scheduled'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.session_title) return;
    const newSession: ClassSession = {
      session_id: 'ses_' + Date.now(),
      class_id: form.class_id || classes[0]?.class_id || '',
      session_number: Number(form.session_number) || 1,
      session_title: form.session_title,
      start_at: form.start_at || new Date().toISOString(),
      end_at: form.end_at || new Date().toISOString(),
      institute_id: form.institute_id || institutes[0]?.institute_id || '',
      location: form.location || 'Online',
      session_status: 'scheduled'
    };
    const updated = [newSession, ...sessions];
    erpService.saveClassSessions(updated);
    setSessions(updated);
    setShowModal(false);
    setForm({
      class_id: classes[0]?.class_id || '',
      session_number: 1,
      session_title: '',
      start_at: '2026-12-01T09:00',
      end_at: '2026-12-01T11:30',
      institute_id: institutes[0]?.institute_id || '',
      location: 'Zoom Room',
      session_status: 'scheduled'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Lịch Giảng Dạy & Buổi Học</h2>
          <p className="text-xs text-gray-500 mt-1">Lịch học chi tiết từng buổi, phân công viện và bác sĩ giảng dạy</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Buổi Học Mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sessions.map(ses => {
          const cls = classes.find(c => c.class_id === ses.class_id);
          const inst = institutes.find(i => i.institute_id === ses.institute_id);
          return (
            <div key={ses.session_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                    Buổi {ses.session_number}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {cls?.class_name || cls?.class_code}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{ses.session_title}</h3>
                <div className="space-y-1.5 text-xs text-gray-500 mt-3">
                  <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-pink-500" />
                    <span>{new Date(ses.start_at).toLocaleString('vi-VN')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} className="text-pink-500" />
                    <span>{ses.location} · {inst?.institute_name}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Buổi Học Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn lớp học</label>
                <select
                  value={form.class_id}
                  onChange={e => setForm({...form, class_id: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {classes.map(c => <option key={c.class_id} value={c.class_id}>{c.class_name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Buổi số</label>
                  <input
                    type="number"
                    value={form.session_number}
                    onChange={e => setForm({...form, session_number: Number(e.target.value)})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên buổi học</label>
                  <input
                    type="text"
                    required
                    value={form.session_title}
                    onChange={e => setForm({...form, session_title: e.target.value})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                    placeholder="Ví dụ: Buổi 2: Chuyển hóa đường huyết"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn Viện phụ trách</label>
                <select
                  value={form.institute_id}
                  onChange={e => setForm({...form, institute_id: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {institutes.map(i => <option key={i.institute_id} value={i.institute_id}>{i.institute_name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Địa điểm / Zoom</label>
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
                  Lưu Lịch Học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
