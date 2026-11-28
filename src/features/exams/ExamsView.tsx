import React, { useState } from 'react';
import { Exam, UserProfile } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { FileSpreadsheet, Plus } from 'lucide-react';

interface ExamsViewProps {
  currentUser: UserProfile;
}

export const ExamsView: React.FC<ExamsViewProps> = ({ currentUser }) => {
  const [exams, setExams] = useState<Exam[]>(erpService.getExams());
  const classes = erpService.getClasses();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Exam>>({
    class_id: classes[0]?.class_id || '',
    exam_name: '',
    exam_type: 'certificate_exam',
    max_score: 100,
    pass_score: 50,
    exam_date: '2027-01-30',
    exam_status: 'planned'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.exam_name) return;
    const newExam: Exam = {
      exam_id: 'exam_' + Date.now(),
      class_id: form.class_id || classes[0]?.class_id || '',
      exam_name: form.exam_name,
      exam_type: form.exam_type as any || 'certificate_exam',
      max_score: Number(form.max_score) || 100,
      pass_score: Number(form.pass_score) || 50,
      exam_date: form.exam_date || '2027-01-30',
      exam_status: 'planned',
      created_by: currentUser.uid
    };
    const updated = [newExam, ...exams];
    erpService.saveExams(updated);
    setExams(updated);
    setShowModal(false);
    setForm({ class_id: classes[0]?.class_id || '', exam_name: '', exam_type: 'certificate_exam', max_score: 100, pass_score: 50, exam_date: '2027-01-30', exam_status: 'planned' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Thi Cử & Bài Kiểm Tra</h2>
          <p className="text-xs text-gray-500 mt-1">Tạo bài thi cuối khóa, cấu hình điểm đạt để cấp giấy chứng nhận hoặc chứng chỉ</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Bài Thi Mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {exams.map(ex => {
          const cls = classes.find(c => c.class_id === ex.class_id);
          return (
            <div key={ex.exam_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                    {cls?.class_name || cls?.class_code}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                    Điểm đạt: {ex.pass_score}/{ex.max_score}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{ex.exam_name}</h3>
                <p className="text-xs text-gray-500">Ngày thi: {ex.exam_date}</p>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Bài Thi Mới</h3>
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
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên bài thi / Kiểm tra</label>
                <input
                  type="text"
                  required
                  value={form.exam_name}
                  onChange={e => setForm({...form, exam_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Điểm tối đa</label>
                  <input
                    type="number"
                    value={form.max_score}
                    onChange={e => setForm({...form, max_score: Number(e.target.value)})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Điểm đạt</label>
                  <input
                    type="number"
                    value={form.pass_score}
                    onChange={e => setForm({...form, pass_score: Number(e.target.value)})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Ngày thi</label>
                <input
                  type="date"
                  value={form.exam_date}
                  onChange={e => setForm({...form, exam_date: e.target.value})}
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
                  Lưu Bài Thi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
