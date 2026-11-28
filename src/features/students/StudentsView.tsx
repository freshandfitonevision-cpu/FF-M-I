import React, { useState } from 'react';
import { Student, Enrollment, UserProfile } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { UserCheck, Search, Plus, Edit3, ShieldAlert } from 'lucide-react';

interface StudentsViewProps {
  currentUser: UserProfile;
}

export const StudentsView: React.FC<StudentsViewProps> = ({ currentUser }) => {
  const [students, setStudents] = useState<Student[]>(erpService.getStudents());
  const [enrollments, setEnrollments] = useState<Enrollment[]>(erpService.getEnrollments());
  const classes = erpService.getClasses();
  const customers = erpService.getCustomers();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassId, setSelectedClassId] = useState<string>('all');
  const [editingEnrollment, setEditingEnrollment] = useState<Enrollment | null>(null);
  const [newStudentCode, setNewStudentCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.customer_id || '');
  const [targetClassId, setTargetClassId] = useState(classes[0]?.class_id || '');
  const [assignedCode, setAssignedCode] = useState('001');

  const handleUpdateCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEnrollment) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      erpService.updateStudentCode(editingEnrollment.enrollment_id, newStudentCode, currentUser.uid, currentUser.role);
      setEnrollments(erpService.getEnrollments());
      setSuccessMsg(`Đã cập nhật mã học viên thành công thành ${newStudentCode.padStart(3, '0')}`);
      setEditingEnrollment(null);
    } catch (err: any) {
      setErrorMsg(err.message || 'Lỗi khi cập nhật mã học viên');
    }
  };

  const handleEnrollStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const cust = customers.find(c => c.customer_id === selectedCustomerId);
      if (!cust) throw new Error('Không tìm thấy khách hàng');

      // Check if student record exists for this customer
      let student = students.find(s => s.customer_id === selectedCustomerId);
      if (!student) {
        student = {
          student_id: 'stu_' + Date.now(),
          customer_id: cust.customer_id,
          full_name: cust.full_name,
          phone: cust.phone,
          email: cust.email,
          date_of_birth: '1995-01-01',
          address: cust.address,
          student_status: 'studying',
          is_demo: false,
          created_at: new Date().toISOString()
        };
        erpService.addStudent(student);
        setStudents(erpService.getStudents());
      }

      const newEnrollment: Enrollment = {
        enrollment_id: 'enr_' + Date.now(),
        student_id: student.student_id,
        customer_id: cust.customer_id,
        order_id: 'ord_manual_' + Date.now(),
        order_item_id: 'item_manual_' + Date.now(),
        class_id: targetClassId,
        student_code: assignedCode,
        enrollment_status: 'studying',
        financial_status: 'unpaid',
        enrolled_at: new Date().toISOString(),
        assigned_by: currentUser.uid
      };

      erpService.assignStudentToClass(newEnrollment, assignedCode, currentUser.uid, currentUser.role);
      setEnrollments(erpService.getEnrollments());
      setShowAddModal(false);
      setSuccessMsg('Đã xếp học viên vào lớp và cấp mã thành công!');
    } catch (err: any) {
      setErrorMsg(err.message || 'Lỗi khi xếp lớp');
    }
  };

  const filteredEnrollments = enrollments.filter(enr => {
    const student = students.find(s => s.student_id === enr.student_id);
    const matchSearch = student?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student?.phone.includes(searchTerm) || 
                          enr.student_code.includes(searchTerm);
    const matchClass = selectedClassId === 'all' || enr.class_id === selectedClassId;
    return matchSearch && matchClass;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Học Viên & Mã 001 - 100 Theo Lớp</h2>
          <p className="text-xs text-gray-500 mt-1">Mã học viên từ 001 đến 100 trong mỗi lớp, không trùng lặp trong cùng một lớp</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Xếp Lớp Học Viên</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-sm font-semibold">
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl text-sm font-semibold">
          {successMsg}
        </div>
      )}

      {/* Search & Class Filter */}
      <div className="bg-white p-4 rounded-2xl border border-pink-100 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Tìm theo tên học viên, SĐT, mã lớp..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm focus:outline-none"
          />
        </div>
        <select
          value={selectedClassId}
          onChange={e => setSelectedClassId(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm text-gray-700"
        >
          <option value="all">Tất cả các lớp học</option>
          {classes.map(c => (
            <option key={c.class_id} value={c.class_id}>{c.class_code} - {c.class_name}</option>
          ))}
        </select>
      </div>

      {/* Enrollments Table */}
      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã HV Trong Lớp</th>
                <th className="p-4">Học Viên</th>
                <th className="p-4">Lớp Học</th>
                <th className="p-4">Trạng Thái Tài Chính</th>
                <th className="p-4 text-right">Điều Chỉnh Mã</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {filteredEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Chưa có học viên nào trong danh sách.</td>
                </tr>
              ) : (
                filteredEnrollments.map(enr => {
                  const student = students.find(s => s.student_id === enr.student_id);
                  const cls = classes.find(c => c.class_id === enr.class_id);
                  return (
                    <tr key={enr.enrollment_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4">
                        <span className="px-3 py-1 bg-pink-600 text-white rounded-lg font-extrabold text-sm shadow-xs">
                          {enr.student_code}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-gray-800">{student?.full_name || 'Không rõ'}</div>
                        <div className="text-xs text-gray-400">{student?.phone}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-pink-900">{cls?.class_name || cls?.class_code}</div>
                        <div className="text-xs text-gray-400">{cls?.location}</div>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          enr.financial_status === 'paid' ? 'bg-emerald-100 text-emerald-800' :
                          enr.financial_status === 'partial' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {enr.financial_status === 'paid' ? 'Đã đóng đủ' : enr.financial_status === 'partial' ? 'Đóng một phần' : 'Chưa đóng (Công nợ)'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setEditingEnrollment(enr);
                            setNewStudentCode(enr.student_code);
                          }}
                          className="px-3 py-1.5 bg-pink-50 text-pink-700 hover:bg-pink-100 rounded-lg text-xs font-bold transition inline-flex items-center space-x-1"
                        >
                          <Edit3 size={14} />
                          <span>Đổi Mã</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Student Code Modal */}
      {editingEnrollment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-2">Điều Chỉnh Mã Học Viên</h3>
            <p className="text-xs text-gray-500 mb-4">Nhập mã mới từ 001 đến 100 (không được trùng trong lớp).</p>
            <form onSubmit={handleUpdateCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã học viên mới (001 - 100)</label>
                <input
                  type="text"
                  maxLength={3}
                  required
                  value={newStudentCode}
                  onChange={e => setNewStudentCode(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-center font-bold text-lg text-pink-900"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingEnrollment(null)}
                  className="px-4 py-2 bg-gray-100 rounded-xl text-xs font-bold text-gray-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-600 text-white rounded-xl text-xs font-bold shadow-md"
                >
                  Xác Nhận Đổi Mã
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enroll Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Xếp Học Viên Vào Lớp & Cấp Mã</h3>
            <form onSubmit={handleEnrollStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn Khách Hàng</label>
                <select
                  value={selectedCustomerId}
                  onChange={e => setSelectedCustomerId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {customers.map(c => (
                    <option key={c.customer_id} value={c.customer_id}>{c.full_name} - {c.phone}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn Lớp Học</label>
                <select
                  value={targetClassId}
                  onChange={e => setTargetClassId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {classes.map(cls => (
                    <option key={cls.class_id} value={cls.class_id}>{cls.class_code} - {cls.class_name} (Sĩ số: {cls.enrolled_count}/{cls.capacity})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã học viên trong lớp (001 - 100)</label>
                <input
                  type="text"
                  maxLength={3}
                  required
                  value={assignedCode}
                  onChange={e => setAssignedCode(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-center font-bold text-lg text-pink-900"
                  placeholder="001"
                />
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
                  Xếp Lớp & Cấp Mã
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
