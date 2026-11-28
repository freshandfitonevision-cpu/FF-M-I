import React, { useState } from 'react';
import { Course } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { BookOpen, Plus } from 'lucide-react';

export const CoursesView: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(erpService.getCourses());
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Course>>({
    course_code: 'DD04',
    course_name: '',
    course_category: 'nutrition',
    description: '',
    default_tuition: 5000000,
    course_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.course_name) return;
    const newCourse: Course = {
      course_id: 'course_' + Date.now(),
      course_code: form.course_code || 'DD00',
      course_name: form.course_name,
      course_category: form.course_category as any || 'nutrition',
      description: form.description || '',
      default_tuition: Number(form.default_tuition) || 0,
      course_status: 'active'
    };
    erpService.addCourse(newCourse);
    setCourses(erpService.getCourses());
    setShowModal(false);
    setForm({ course_code: 'DD04', course_name: '', course_category: 'nutrition', description: '', default_tuition: 5000000, course_status: 'active' });
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Khóa Học Dinh Dưỡng & Giảm Mỡ</h2>
          <p className="text-xs text-gray-500 mt-1">Danh mục các chương trình đào tạo chuẩn y khoa</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Khóa Học</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map(course => (
          <div key={course.course_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                  {course.course_code}
                </span>
                <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
                  {course.course_status === 'active' ? 'Đang tuyển sinh' : 'Tạm ngưng'}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{course.course_name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{course.description}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-pink-50 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Học phí tham khảo:</span>
              <span className="font-extrabold text-pink-700 text-sm">{formatCurrency(course.default_tuition)}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Khóa Học Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã khóa học</label>
                <input
                  type="text"
                  required
                  value={form.course_code}
                  onChange={e => setForm({...form, course_code: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên khóa học</label>
                <input
                  type="text"
                  required
                  value={form.course_name}
                  onChange={e => setForm({...form, course_name: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Học phí tham khảo (VNĐ)</label>
                <input
                  type="number"
                  required
                  value={form.default_tuition}
                  onChange={e => setForm({...form, default_tuition: Number(e.target.value)})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mô tả</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  rows={3}
                ></textarea>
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
                  Lưu Khóa Học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
