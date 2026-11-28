import React, { useState } from 'react';
import { UserProfile, Attendance } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { ClipboardCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface AttendanceViewProps {
  currentUser: UserProfile;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({ currentUser }) => {
  const classes = erpService.getClasses();
  const sessions = erpService.getClassSessions();
  const enrollments = erpService.getEnrollments();
  const students = erpService.getStudents();
  const [attendanceList, setAttendanceList] = useState<Attendance[]>(erpService.getAttendance());

  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.class_id || '');
  const [selectedSessionId, setSelectedSessionId] = useState(sessions[0]?.session_id || '');

  const classEnrollments = enrollments.filter(e => e.class_id === selectedClassId);

  const handleMark = (enrollmentId: string, studentCode: string, status: 'present' | 'absent' | 'late' | 'excused') => {
    const record: Attendance = {
      attendance_id: 'att_' + Date.now() + Math.random().toString(36).substr(2, 5),
      class_id: selectedClassId,
      session_id: selectedSessionId || 'ses_default',
      enrollment_id: enrollmentId,
      student_code: studentCode,
      attendance_status: status,
      marked_by: currentUser.uid,
      marked_at: new Date().toISOString(),
      notes: ''
    };
    erpService.markAttendance(record, currentUser.uid, currentUser.role);
    setAttendanceList(erpService.getAttendance());
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Điểm Danh Học Viên Theo Lớp</h2>
        <p className="text-xs text-gray-500 mt-1">Điểm danh học viên theo mã số 001 - 100 trong từng buổi học</p>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-pink-100 shadow-sm flex flex-col sm:flex-row gap-3">
        <select
          value={selectedClassId}
          onChange={e => setSelectedClassId(e.target.value)}
          className="px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
        >
          {classes.map(c => <option key={c.class_id} value={c.class_id}>{c.class_code} - {c.class_name}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã HV</th>
                <th className="p-4">Họ Tên Học Viên</th>
                <th className="p-4">Trạng Thái Điểm Danh</th>
                <th className="p-4 text-right">Thao Tác Nhanh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {classEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-400">Không có học viên nào trong lớp này.</td>
                </tr>
              ) : (
                classEnrollments.map(enr => {
                  const student = students.find(s => s.student_id === enr.student_id);
                  const existingAtt = attendanceList.find(a => a.class_id === selectedClassId && a.enrollment_id === enr.enrollment_id);
                  const status = existingAtt?.attendance_status || 'present';

                  return (
                    <tr key={enr.enrollment_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4">
                        <span className="px-3 py-1 bg-pink-600 text-white rounded-lg font-bold text-sm">
                          {enr.student_code}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-gray-800">{student?.full_name}</td>
                      <td className="p-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          status === 'present' ? 'bg-emerald-100 text-emerald-800' :
                          status === 'absent' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {status === 'present' ? 'Có mặt' : status === 'absent' ? 'Vắng mặt' : 'Đi muộn / Có phép'}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleMark(enr.enrollment_id, enr.student_code, 'present')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${status === 'present' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                        >
                          Có mặt
                        </button>
                        <button
                          onClick={() => handleMark(enr.enrollment_id, enr.student_code, 'absent')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${status === 'absent' ? 'bg-rose-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                        >
                          Vắng mặt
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
    </div>
  );
};
