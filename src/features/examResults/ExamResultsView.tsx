import React, { useState } from 'react';
import { UserProfile, ExamResult } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Award, CheckCircle, Plus } from 'lucide-react';

interface ExamResultsViewProps {
  currentUser: UserProfile;
}

export const ExamResultsView: React.FC<ExamResultsViewProps> = ({ currentUser }) => {
  const [results, setResults] = useState<ExamResult[]>(erpService.getExamResults());
  const exams = erpService.getExams();
  const enrollments = erpService.getEnrollments();
  const students = erpService.getStudents();

  const [showModal, setShowModal] = useState(false);
  const [examId, setExamId] = useState(exams[0]?.exam_id || '');
  const [enrollmentId, setEnrollmentId] = useState(enrollments[0]?.enrollment_id || '');
  const [score, setScore] = useState(85);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const ex = exams.find(x => x.exam_id === examId);
    const enr = enrollments.find(x => x.enrollment_id === enrollmentId);
    if (!ex || !enr) return;

    const passed = score >= ex.pass_score;
    const res: ExamResult = {
      result_id: 'res_' + Date.now(),
      exam_id: examId,
      class_id: enr.class_id,
      enrollment_id: enrollmentId,
      score: Number(score),
      max_score: ex.max_score,
      result_status: passed ? 'passed' : 'failed',
      certificate_eligible: passed,
      diploma_eligible: passed,
      graded_by: currentUser.uid,
      graded_at: new Date().toISOString(),
      notes: passed ? 'Đạt chuẩn cấp chứng chỉ' : 'Chưa đạt'
    };

    erpService.saveExamResult(res, currentUser.uid, currentUser.role);
    setResults(erpService.getExamResults());
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Kết Quả Thi & Điểm Số Học Viên</h2>
          <p className="text-xs text-gray-500 mt-1">Phòng Tuyển Sinh nhập điểm thi, hệ thống xác định học viên đạt để cấp giấy chứng nhận hoặc chứng chỉ</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Nhập Điểm Thi Mới</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Học Viên</th>
                <th className="p-4">Bài Thi</th>
                <th className="p-4">Điểm Số</th>
                <th className="p-4">Kết Quả</th>
                <th className="p-4">Đủ Điều Kiện Cấp Giấy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {results.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Chưa có kết quả điểm thi nào được nhập.</td>
                </tr>
              ) : (
                results.map(r => {
                  const enr = enrollments.find(e => e.enrollment_id === r.enrollment_id);
                  const st = students.find(s => s.student_id === enr?.student_id);
                  const ex = exams.find(e => e.exam_id === r.exam_id);
                  return (
                    <tr key={r.result_id} className="hover:bg-pink-50/30 transition">
                      <td className="p-4 font-bold text-gray-800">{st?.full_name}</td>
                      <td className="p-4 text-gray-700">{ex?.exam_name}</td>
                      <td className="p-4 font-extrabold text-pink-900">{r.score} / {r.max_score}</td>
                      <td className="p-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          r.result_status === 'passed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {r.result_status === 'passed' ? 'ĐẠT' : 'KHÔNG ĐẠT'}
                        </span>
                      </td>
                      <td className="p-4">
                        {r.certificate_eligible ? 'Có (Chứng nhận & Chứng chỉ)' : 'Không'}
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
            <h3 className="text-lg font-bold text-pink-950 mb-4">Nhập Điểm Thi Học Viên</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn bài thi</label>
                <select
                  value={examId}
                  onChange={e => setExamId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {exams.map(e => <option key={e.exam_id} value={e.exam_id}>{e.exam_name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn học viên đăng ký</label>
                <select
                  value={enrollmentId}
                  onChange={e => setEnrollmentId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {enrollments.map(enr => {
                    const st = students.find(s => s.student_id === enr.student_id);
                    return <option key={enr.enrollment_id} value={enr.enrollment_id}>{st?.full_name} (Mã: {enr.student_code})</option>;
                  })}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Điểm số thực tế</label>
                <input
                  type="number"
                  required
                  value={score}
                  onChange={e => setScore(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm font-bold text-pink-900"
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
                  Lưu Điểm Thi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
