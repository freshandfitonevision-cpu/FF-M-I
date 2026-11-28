import React, { useState } from 'react';
import { Department } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Building, ShieldCheck } from 'lucide-react';

export const DepartmentsView: React.FC = () => {
  const [departments] = useState<Department[]>(erpService.getDepartments());

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">8 Phòng Ban Công Ty Fresh & Fit</h2>
        <p className="text-xs text-gray-500 mt-1">Cơ cấu tổ chức phòng ban và phân quyền nghiệp vụ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {departments.map(dept => (
          <div key={dept.department_id} className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-pink-100 text-pink-800 rounded-lg text-xs font-bold">
                  {dept.department_code}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{dept.department_name}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{dept.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
