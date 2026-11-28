import React from 'react';
import { 
  Users, ShoppingCart, GraduationCap, Wallet, CreditCard, 
  TrendingUp, Building2, Award, ArrowUpRight, CheckCircle2, Clock
} from 'lucide-react';
import { erpService } from '../../services/erpService';

export const Dashboard: React.FC = () => {
  const customers = erpService.getCustomers();
  const orders = erpService.getOrders();
  const students = erpService.getStudents();
  const classes = erpService.getClasses();
  const payments = erpService.getPayments();
  const auditLogs = erpService.getAuditLogs();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);
  const totalPaid = payments.filter(p => p.payment_status === 'confirmed').reduce((sum, p) => sum + p.amount, 0);
  const totalDebt = orders.reduce((sum, o) => sum + o.outstanding_amount, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-500 rounded-3xl p-6 lg:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
            Fresh & Fit Academy ERP · Vibe Lab TOPMAX
          </span>
          <h1 className="text-2xl lg:text-3xl font-extrabold mt-3 leading-tight">
            Chào mừng bạn đến với hệ thống quản trị tổng thể công ty
          </h1>
          <p className="text-pink-100 text-sm mt-2 leading-relaxed">
            Quản lý xuyên suốt từ khách hàng, bán hàng, tuyển sinh, lớp học, tài chính, công nợ, điểm danh, thi cử đến chứng nhận và đồng bộ Google Sheets.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-pink-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tổng Doanh Thu</p>
            <h3 className="text-xl font-extrabold text-pink-950 mt-1">{formatCurrency(totalRevenue)}</h3>
            <span className="text-xs text-emerald-600 font-semibold flex items-center mt-1">
              <TrendingUp size={14} className="mr-1" /> Theo đơn đăng ký
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
            <Wallet size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-pink-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tiền Thực Thu</p>
            <h3 className="text-xl font-extrabold text-emerald-700 mt-1">{formatCurrency(totalPaid)}</h3>
            <span className="text-xs text-emerald-600 font-semibold flex items-center mt-1">
              <CheckCircle2 size={14} className="mr-1" /> Đã xác nhận kế toán
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <ShoppingCart size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-pink-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Công Nợ Phải Thu</p>
            <h3 className="text-xl font-extrabold text-rose-600 mt-1">{formatCurrency(totalDebt)}</h3>
            <span className="text-xs text-rose-500 font-semibold flex items-center mt-1">
              <Clock size={14} className="mr-1" /> Cần đôn đốc thu
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <CreditCard size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-pink-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Khách Hàng & Học Viên</p>
            <h3 className="text-xl font-extrabold text-pink-950 mt-1">{customers.length} KH / {students.length} HV</h3>
            <span className="text-xs text-pink-600 font-semibold flex items-center mt-1">
              <Users size={14} className="mr-1" /> Đang hoạt động
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
            <Users size={24} />
          </div>
        </div>
      </div>

      {/* Grid sections: Classes & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Classes overview */}
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-pink-950 text-base">Danh sách Lớp học đang hoạt động</h3>
            <span className="text-xs text-pink-600 font-semibold bg-pink-50 px-2.5 py-1 rounded-full">
              {classes.length} Lớp
            </span>
          </div>
          <div className="space-y-3">
            {classes.map(cls => (
              <div key={cls.class_id} className="p-4 rounded-xl border border-pink-50 bg-pink-50/20 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-pink-100 text-pink-800 rounded">
                      {cls.class_code}
                    </span>
                    <h4 className="font-bold text-gray-800 text-sm">{cls.class_name}</h4>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Sức chứa: {cls.enrolled_count}/{cls.capacity} học viên · Địa điểm: {cls.location}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    cls.class_status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {cls.class_status === 'active' ? 'Đang học' : 'Đã lên kế hoạch'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Logs */}
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <h3 className="font-bold text-pink-950 text-base mb-4">Hoạt động gần đây</h3>
          <div className="space-y-3">
            {auditLogs.slice(0, 5).map(log => (
              <div key={log.log_id} className="text-xs border-l-2 border-pink-500 pl-3 py-1">
                <p className="font-semibold text-gray-800">{log.reason}</p>
                <p className="text-gray-400 text-[11px] mt-0.5">
                  {new Date(log.created_at).toLocaleString('vi-VN')} · {log.actor_role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
