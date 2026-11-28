import React, { useState } from 'react';
import { Course, ClassEntity } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { BookOpen, Plus, Search, Edit, CheckCircle, GraduationCap } from 'lucide-react';

export const CoursesView: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(erpService.getCourses());
  const classes: ClassEntity[] = erpService.getClasses();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [form, setForm] = useState<Partial<Course>>({
    course_code: 'DD05',
    course_name: '',
    course_category: 'nutrition',
    description: '',
    default_tuition: 5000000,
    course_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.course_name || !form.course_code) return;
    
    // Check duplicate course code
    if (courses.some(c => c.course_code.toLowerCase() === form.course_code?.toLowerCase())) {
      alert('Mã khóa học này đã tồn tại.');
      return;
    }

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
    setSuccessMsg('Đã thêm khóa học mới thành công!');
    setTimeout(() => setSuccessMsg(''), 4000);

    setForm({ course_code: 'DD05', course_name: '', course_category: 'nutrition', description: '', default_tuition: 5000000, course_status: 'active' });
  };

  const filteredCourses = courses.filter(c => {
    const matchSearch = c.course_name.toLowerCase().includes(searchTerm.toLowerCase()) || c.course_code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = categoryFilter === 'all' || c.course_category === categoryFilter;
    return matchSearch && matchCat;
  });

  const formatCurrency = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  const categoryLabels: Record<string, string> = {
    nutrition: 'Dinh dưỡng',
    weight_loss: 'Giảm mỡ',
    lactation: 'Kích sữa',
    advanced: 'Nâng cao'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Khóa Học (Vòng 3)</h2>
          <p className="text-xs text-gray-500 mt-1">Danh mục chương trình đào tạo chuẩn y khoa và thống kê số lớp trực thuộc</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Thêm Khóa Học</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm font-semibold flex items-center space-x-2">
          <CheckCircle size={18} className="text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-2xl border border-pink-100 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Tìm theo tên hoặc mã khóa học..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700"
        >
          <option value="all">Tất cả danh mục</option>
          <option value="nutrition">Dinh dưỡng</option>
          <option value="weight_loss">Giảm mỡ</option>
          <option value="lactation">Kích sữa</option>
          <option value="advanced">Nâng cao</option>
        </select>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map(course => {
          const classCount = classes.filter(c => c.course_id === course.course_id).length;
          return (
            <div key={course.course_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                    {course.course_code}
                  </span>
                  <span className="text-xs text-pink-700 font-semibold bg-pink-50 px-2.5 py-1 rounded-full">
                    {categoryLabels[course.course_category] || course.course_category}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{course.course_name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{course.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-pink-50 space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <GraduationCap size={14} className="text-pink-600" />
                    <span>Số lớp trực thuộc:</span>
                  </span>
                  <span className="font-bold text-pink-900">{classCount} lớp</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">Học phí tham khảo:</span>
                  <span className="font-extrabold text-pink-700 text-sm">{formatCurrency(course.default_tuition)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Course Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Thêm Khóa Học Mới</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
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
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Danh mục</label>
                  <select
                    value={form.course_category}
                    onChange={e => setForm({...form, course_category: e.target.value as any})}
                    className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                  >
                    <option value="nutrition">Dinh dưỡng</option>
                    <option value="weight_loss">Giảm mỡ</option>
                    <option value="lactation">Kích sữa</option>
                    <option value="advanced">Nâng cao</option>
                  </select>
                </div>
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
