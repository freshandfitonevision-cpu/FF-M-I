import React, { useState } from 'react';
import { Employee } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { UserCog, Plus, Phone, Mail } from 'lucide-react';

export const HrView: React.FC = () => {
  const [employees] = useState<Employee[]>(erpService.getEmployees());
  const departments = erpService.getDepartments();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Quản Lý Nhân Sự Công Ty</h2>
          <p className="text-xs text-gray-500 mt-1">Danh sách nhân sự các phòng ban Fresh & Fit Academy</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã NV / Họ Tên</th>
                <th className="p-4">Chức Vụ</th>
                <th className="p-4">Phòng Ban</th>
                <th className="p-4">Liên Hệ</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {employees.map(emp => {
                const dept = departments.find(d => d.department_id === emp.department_id);
                return (
                  <tr key={emp.employee_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4">
                      <div className="font-bold text-pink-900">{emp.employee_code}</div>
                      <div className="font-semibold text-gray-800">{emp.full_name}</div>
                    </td>
                    <td className="p-4 text-gray-700">{emp.position}</td>
                    <td className="p-4 font-medium text-pink-700">{dept?.department_name}</td>
                    <td className="p-4 text-xs text-gray-500">
                      <div>{emp.phone}</div>
                      <div>{emp.email}</div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                        Đang làm việc
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
