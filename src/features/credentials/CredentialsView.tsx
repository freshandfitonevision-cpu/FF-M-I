import React, { useState } from 'react';
import { UserProfile, Credential } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { FileCheck, Plus, Award } from 'lucide-react';

interface CredentialsViewProps {
  currentUser: UserProfile;
}

export const CredentialsView: React.FC<CredentialsViewProps> = ({ currentUser }) => {
  const [credentials, setCredentials] = useState<Credential[]>(erpService.getCredentials());
  const students = erpService.getStudents();
  const enrollments = erpService.getEnrollments();

  const [showModal, setShowModal] = useState(false);
  const [studentId, setStudentId] = useState(students[0]?.student_id || '');
  const [enrollmentId, setEnrollmentId] = useState(enrollments[0]?.enrollment_id || '');
  const [credType, setCredType] = useState<'certificate' | 'diploma'>('certificate');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const enr = enrollments.find(e => e.enrollment_id === enrollmentId);
    if (!enr) return;

    const newCred: Credential = {
      credential_id: 'cred_' + Date.now(),
      student_id: studentId,
      enrollment_id: enrollmentId,
      class_id: enr.class_id,
      credential_type: credType,
      serial_number: 'FF2026' + Math.floor(1000 + Math.random() * 9000),
      issued_at: new Date().toISOString(),
      issued_by: currentUser.uid,
      credential_status: 'issued',
      verification_url: 'https://freshandfit.vn/verify/' + Date.now()
    };

    erpService.issueCredential(newCred, currentUser.uid, currentUser.role);
    setCredentials(erpService.getCredentials());
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Giấy Chứng Nhận & Chứng Chỉ</h2>
          <p className="text-xs text-gray-500 mt-1">Cấp giấy chứng nhận hoặc chứng chỉ cho học viên đạt kết quả thi (có thể cấp cả hai)</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Xác Nhận Cấp Giấy</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Số Hiệu / Serial</th>
                <th className="p-4">Học Viên</th>
                <th className="p-4">Loại Giấy Tờ</th>
                <th className="p-4">Ngày Cấp</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {credentials.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Chưa có giấy tờ nào được cấp.</td>
                </tr>
              ) : (
                credentials.map(c => {
                  const st = students.find(s => s.student_id === c.student_id);
                  return (
                    <tr key={c.credential_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4 font-bold text-pink-900">{c.serial_number}</td>
                      <td className="p-4 font-bold text-gray-800">{st?.full_name}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-pink-100 text-pink-800 rounded-full text-xs font-semibold uppercase">
                          {c.credential_type === 'certificate' ? 'Giấy chứng nhận' : 'Chứng chỉ y khoa'}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600">{new Date(c.issued_at).toLocaleDateString('vi-VN')}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                          Đã cấp hợp lệ
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Cấp Giấy Chứng Nhận / Chứng Chỉ</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn học viên</label>
                <select
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {students.map(s => <option key={s.student_id} value={s.student_id}>{s.full_name} - {s.phone}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn đăng ký lớp học</label>
                <select
                  value={enrollmentId}
                  onChange={e => setEnrollmentId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {enrollments.map(enr => {
                    const st = students.find(s => s.student_id === enr.student_id);
                    return <option key={enr.enrollment_id} value={enr.enrollment_id}>{st?.full_name} (Mã lớp: {enr.student_code})</option>;
                  })}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Loại giấy tờ</label>
                <select
                  value={credType}
                  onChange={e => setCredType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  <option value="certificate">Giấy chứng nhận hoàn thành khóa học</option>
                  <option value="diploma">Chứng chỉ hành nghề / Chuyên môn y khoa</option>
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
                  Xác Nhận Cấp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
