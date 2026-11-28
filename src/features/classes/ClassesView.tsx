import React, { useState } from 'react';
import { ClassEntity, UserProfile } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { GraduationCap, Plus, Calendar, MapPin, Users, Search, Eye, CheckCircle } from 'lucide-react';

interface ClassesViewProps {
  currentUser: UserProfile;
}

export const ClassesView: React.FC<ClassesViewProps> = ({ currentUser }) => {
  const [classes, setClasses] = useState<ClassEntity[]>(erpService.getClasses());
  const courses = erpService.getCourses();
  const institutes = erpService.getInstitutes();
  const doctors = erpService.getDoctors();
  const sessions = erpService.getClassSessions();
  const healthCoaches = erpService.getHealthCoaches();
  const enrollments = erpService.getEnrollments();
  const students = erpService.getStudents();

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [showModal, setShowModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassEntity | null>(null);
  const [activeTab, setActiveTab] = useState<'institutes' | 'sessions' | 'coaches' | 'students'>('institutes');
  const [successMsg, setSuccessMsg] = useState('');

  const [form, setForm] = useState<Partial<ClassEntity>>({
    class_code: 'K22-DD',
    class_name: '',
    class_type: 'nutrition_training',
    start_date: '2026-12-20',
    end_date: '2027-03-20',
    capacity: 100,
    location: 'Cơ sở Hà Nội & Zoom',
    class_status: 'active'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.class_name || !form.class_code) return;

    // Check duplicate class code
    if (classes.some(c => c.class_code.toLowerCase() === form.class_code?.toLowerCase())) {
      alert('Mã lớp học này đã tồn tại. Tuyệt đối không được trùng mã lớp!');
      return;
    }

    const capacity = Number(form.capacity) || 100;
    if (capacity < 50 || capacity > 100) {
      alert('Sức chứa lớp học phải từ 50 đến 100 học viên.');
      return;
    }

    const newClass: ClassEntity = {
      class_id: 'class_' + Date.now(),
      class_code: form.class_code || 'K22',
      class_name: form.class_name,
      class_type: form.class_type as any || 'nutrition_training',
      start_date: form.start_date || '2026-12-20',
      end_date: form.end_date || '2027-03-20',
      capacity,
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
    setSuccessMsg('Đã tạo lớp học mới và lưu vào Firebase thành công!');
    setTimeout(() => setSuccessMsg(''), 4000);

    setForm({
      class_code: 'K22-DD',
      class_name: '',
      class_type: 'nutrition_training',
      start_date: '2026-12-20',
      end_date: '2027-03-20',
      capacity: 100,
      location: 'Cơ sở Hà Nội & Zoom',
      class_status: 'active'
    });
  };

  const filteredClasses = classes.filter(c => {
    const matchSearch = c.class_name.toLowerCase().includes(searchTerm.toLowerCase()) || c.class_code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === 'all' || c.class_type === typeFilter;
    const matchStatus = statusFilter === 'all' || c.class_status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const typeLabels: Record<string, string> = {
    nutrition_training: 'Đào tạo dinh dưỡng',
    weight_loss: 'Giảm mỡ',
    lactation: 'Kích sữa'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Lớp Học & Chi Tiết (Vòng 3)</h2>
          <p className="text-xs text-gray-500 mt-1">Sức chứa tối đa 50 - 100 học viên, quản lý Viện, bác sĩ, lịch học và Health Coach</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Lớp Học Mới</span>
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
            placeholder="Tìm theo mã hoặc tên lớp..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700"
          >
            <option value="all">Tất cả loại lớp</option>
            <option value="nutrition_training">Đào tạo dinh dưỡng</option>
            <option value="weight_loss">Lớp giảm mỡ</option>
            <option value="lactation">Lớp kích sữa</option>
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="planned">Đã lên kế hoạch</option>
            <option value="completed">Đã kết thúc</option>
          </select>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClasses.map(cls => (
          <div key={cls.class_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                  {cls.class_code}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  {cls.class_status === 'active' ? 'Đang học' : 'Lên kế hoạch'}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{cls.class_name}</h3>
              <p className="text-xs text-pink-700 font-medium mb-3">{typeLabels[cls.class_type] || cls.class_type}</p>
              
              <div className="space-y-1.5 text-xs text-gray-500">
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
              <button
                onClick={() => setSelectedClass(cls)}
                className="px-3 py-1.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-xs font-bold shadow-xs transition flex items-center space-x-1"
              >
                <Eye size={14} />
                <span>Chi Tiết</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Class Detail Modal with Tabs */}
      {selectedClass && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 shadow-2xl border border-pink-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-pink-100">
              <div>
                <span className="px-2.5 py-1 bg-pink-100 text-pink-800 rounded text-xs font-bold">{selectedClass.class_code}</span>
                <h3 className="text-lg font-bold text-pink-950 mt-1">{selectedClass.class_name}</h3>
              </div>
              <button onClick={() => setSelectedClass(null)} className="text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-pink-100 mt-4 space-x-4">
              <button
                onClick={() => setActiveTab('institutes')}
                className={`pb-2.5 text-xs font-bold border-b-2 transition ${activeTab === 'institutes' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'}`}
              >
                Viện & Bác Sĩ
              </button>
              <button
                onClick={() => setActiveTab('sessions')}
                className={`pb-2.5 text-xs font-bold border-b-2 transition ${activeTab === 'sessions' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'}`}
              >
                Lịch Giảng Dạy ({sessions.filter(s => s.class_id === selectedClass.class_id).length})
              </button>
              <button
                onClick={() => setActiveTab('coaches')}
                className={`pb-2.5 text-xs font-bold border-b-2 transition ${activeTab === 'coaches' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'}`}
              >
                Health Coach Phụ Trách
              </button>
              <button
                onClick={() => setActiveTab('students')}
                className={`pb-2.5 text-xs font-bold border-b-2 transition ${activeTab === 'students' ? 'border-pink-600 text-pink-600' : 'border-transparent text-gray-500'}`}
              >
                Danh Sách Học Viên ({enrollments.filter(e => e.class_id === selectedClass.class_id).length})
              </button>
            </div>

            {/* Tab Content */}
            <div className="py-4">
              {activeTab === 'institutes' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">Các Viện & Bác Sĩ Trực Thuộc Giảng Dạy Lớp Này</h4>
                  {institutes.map(inst => (
                    <div key={inst.institute_id} className="p-3 bg-pink-50/50 rounded-xl border border-pink-100">
                      <p className="font-bold text-pink-900 text-sm">{inst.institute_name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{inst.address} · Liên hệ: {inst.contact_person}</p>
                      <div className="mt-2 pt-2 border-t border-pink-100 flex flex-wrap gap-2">
                        {doctors.map(doc => (
                          <span key={doc.doctor_id} className="text-xs bg-white px-2.5 py-1 rounded-lg border border-pink-200 text-gray-700 font-medium">
                            👨‍⚕️ {doc.full_name} ({doc.specialty})
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'sessions' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">Lịch Học & Buổi Giảng Dạy</h4>
                  {sessions.filter(s => s.class_id === selectedClass.class_id).length === 0 ? (
                    <p className="text-xs text-gray-400">Chưa có lịch giảng dạy cụ thể cho lớp này.</p>
                  ) : (
                    sessions.filter(s => s.class_id === selectedClass.class_id).map(ses => (
                      <div key={ses.session_id} className="p-3 bg-pink-50/50 rounded-xl border border-pink-100 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-sm text-gray-800">{ses.session_title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">Thời gian: {new Date(ses.start_at).toLocaleString('vi-VN')} · Địa điểm: {ses.location}</p>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full">Đã lên lịch</span>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'coaches' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">Health Coach Đang Phụ Trách</h4>
                  {healthCoaches.map(hc => (
                    <div key={hc.coach_id} className="p-3 bg-pink-50/50 rounded-xl border border-pink-100 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-sm text-gray-800">{hc.full_name}</p>
                        <p className="text-xs text-gray-500">Cấp độ: {hc.coach_level.toUpperCase()} · SĐT: {hc.phone}</p>
                      </div>
                      <span className="text-xs font-bold text-pink-700 bg-pink-100 px-2.5 py-1 rounded-lg">Đang phân công</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'students' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-800">Danh Sách Học Viên Trong Lớp</h4>
                  {enrollments.filter(e => e.class_id === selectedClass.class_id).length === 0 ? (
                    <p className="text-xs text-gray-400">Chưa có học viên nào trong lớp này.</p>
                  ) : (
                    enrollments.filter(e => e.class_id === selectedClass.class_id).map(enr => {
                      const st = students.find(s => s.student_id === enr.student_id);
                      return (
                        <div key={enr.enrollment_id} className="p-3 bg-pink-50/50 rounded-xl border border-pink-100 flex justify-between items-center">
                          <div>
                            <span className="font-bold text-pink-900 mr-2">Mã {enr.student_code}</span>
                            <span className="font-bold text-gray-800">{st?.full_name}</span>
                            <p className="text-xs text-gray-400">{st?.phone}</p>
                          </div>
                          <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">Đang học</span>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end pt-4 border-t border-pink-100">
              <button
                onClick={() => setSelectedClass(null)}
                className="px-5 py-2 bg-pink-600 text-white rounded-xl text-xs font-bold shadow-md"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Class Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Lớp Học Mới (Sức chứa 50-100)</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã lớp (Tuyệt đối không trùng)</label>
                <input
                  type="text"
                  required
                  value={form.class_code}
                  onChange={e => setForm({...form, class_code: e.target.value})}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm font-bold"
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
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Sức chứa (50 - 100)</label>
                  <input
                    type="number"
                    max={100}
                    min={50}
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
                    <option value="weight_loss">Lớp giảm mỡ</option>
                    <option value="lactation">Lớp kích sữa</option>
                  </select>
                </div>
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
