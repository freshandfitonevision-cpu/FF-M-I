import React from 'react';
import { 
  LayoutDashboard, Users, ShoppingCart, BookOpen, GraduationCap, 
  UserCheck, Building2, Stethoscope, Calendar, HeartPulse, Milk, 
  ClipboardCheck, Wallet, CreditCard, FileSpreadsheet, Award, 
  FileCheck, Truck, UserCog, Building, BarChart3, Settings, 
  History, RefreshCw, LogOut, ShieldAlert
} from 'lucide-react';
import { UserProfile } from '../../types/erp';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, setActiveTab, currentUser, onLogout, isOpen, setIsOpen 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard, group: 'Chung' },
    { id: 'customers', label: 'Khách hàng', icon: Users, group: 'Kinh doanh & Bán hàng' },
    { id: 'sales', label: 'Bán hàng', icon: ShoppingCart, group: 'Kinh doanh & Bán hàng' },
    { id: 'courses', label: 'Khóa học', icon: BookOpen, group: 'Đào tạo & Tuyển sinh' },
    { id: 'classes', label: 'Lớp học', icon: GraduationCap, group: 'Đào tạo & Tuyển sinh' },
    { id: 'students', label: 'Học viên (Mã 001-100)', icon: UserCheck, group: 'Đào tạo & Tuyển sinh' },
    { id: 'institutes', label: 'Viện đào tạo', icon: Building2, group: 'Y tế & Chuyên gia' },
    { id: 'doctors', label: 'Bác sĩ', icon: Stethoscope, group: 'Y tế & Chuyên gia' },
    { id: 'sessions', label: 'Lịch giảng dạy', icon: Calendar, group: 'Y tế & Chuyên gia' },
    { id: 'health_coach', label: 'Health Coach', icon: HeartPulse, group: 'Y tế & Chuyên gia' },
    { id: 'lactation', label: 'Phòng Kích Sữa', icon: Milk, group: 'Y tế & Chuyên gia' },
    { id: 'attendance', label: 'Điểm danh', icon: ClipboardCheck, group: 'Vận hành học tập' },
    { id: 'finance', label: 'Tài chính & Thu phí', icon: Wallet, group: 'Tài chính & Công nợ' },
    { id: 'debt', label: 'Công nợ', icon: CreditCard, group: 'Tài chính & Công nợ' },
    { id: 'exams', label: 'Thi cử & Bài kiểm tra', icon: FileSpreadsheet, group: 'Khảo thí & Chứng nhận' },
    { id: 'exam_results', label: 'Kết quả thi', icon: Award, group: 'Khảo thí & Chứng nhận' },
    { id: 'credentials', label: 'Chứng nhận & Chứng chỉ', icon: FileCheck, group: 'Khảo thí & Chứng nhận' },
    { id: 'shipments', label: 'Vận chuyển giấy tờ', icon: Truck, group: 'Khảo thí & Chứng nhận' },
    { id: 'hr', label: 'Nhân sự', icon: UserCog, group: 'Quản trị nội bộ' },
    { id: 'departments', label: 'Phòng ban', icon: Building, group: 'Quản trị nội bộ' },
    { id: 'reports', label: 'Báo cáo doanh thu', icon: BarChart3, group: 'Báo cáo & Tích hợp' },
    { id: 'settings', label: 'Cài đặt & Apps Script', icon: Settings, group: 'Báo cáo & Tích hợp' },
    { id: 'audit_logs', label: 'Nhật ký hoạt động', icon: History, group: 'Báo cáo & Tích hợp' },
    { id: 'sync_logs', label: 'Nhật ký đồng bộ', icon: RefreshCw, group: 'Báo cáo & Tích hợp' },
  ];

  const roleNames: Record<string, string> = {
    admin: 'Quản trị hệ thống',
    director: 'Ban Giám Đốc',
    sales: 'Nhân viên Bán hàng',
    admissions: 'Nhân viên Tuyển sinh',
    accountant: 'Kế toán trưởng',
    hr: 'Hành chính Nhân sự',
    marketing: 'Marketing',
    health_coach: 'Health Coach',
    lactation: 'Chuyên viên Kích sữa',
    lecturer: 'Giảng viên'
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-72 bg-white border-r border-pink-100 shadow-xl flex flex-col transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo header */}
        <div className="p-5 border-b border-pink-100 flex items-center justify-between bg-gradient-to-r from-pink-50 to-rose-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-600 to-rose-400 flex items-center justify-center text-white font-bold text-xl shadow-md">
              F&F
            </div>
            <div>
              <h1 className="font-bold text-pink-900 text-base leading-tight">Fresh & Fit ERP</h1>
              <p className="text-xs text-pink-600 font-medium">Academy Management</p>
            </div>
          </div>
        </div>

        {/* User profile card */}
        <div className="p-3 m-3 bg-pink-50/70 rounded-xl border border-pink-100 flex items-center justify-between">
          <div className="truncate">
            <p className="text-xs font-bold text-pink-900 truncate">{currentUser.full_name}</p>
            <p className="text-[11px] text-pink-600 truncate">{roleNames[currentUser.role] || currentUser.role}</p>
          </div>
          <button 
            onClick={onLogout}
            title="Đăng xuất"
            className="p-1.5 rounded-lg text-rose-600 hover:bg-white hover:shadow-sm transition"
          >
            <LogOut size={16} />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
                  ${isActive 
                    ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20' 
                    : 'text-gray-600 hover:bg-pink-50 hover:text-pink-900'}
                `}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-pink-500'} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-pink-100 bg-pink-50/30 text-center text-[11px] text-gray-500">
          <span>Fresh & Fit Academy ERP v2.6 · TOPMAX</span>
        </div>
      </aside>
    </>
  );
};
