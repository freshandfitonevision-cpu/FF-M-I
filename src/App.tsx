import React, { useState } from 'react';
import { UserProfile } from './types/erp';
import { erpService } from './services/erpService';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { FloatingBackgroundShapes } from './components/Layout/FloatingBackgroundShapes';
import { Login } from './features/auth/Login';
import { Dashboard } from './features/dashboard/Dashboard';
import { CustomersView } from './features/customers/CustomersView';
import { SalesView } from './features/sales/SalesView';
import { CoursesView } from './features/courses/CoursesView';
import { ClassesView } from './features/classes/ClassesView';
import { StudentsView } from './features/students/StudentsView';
import { InstitutesView } from './features/institutes/InstitutesView';
import { DoctorsView } from './features/doctors/DoctorsView';
import { ClassSessionsView } from './features/sessions/ClassSessionsView';
import { HealthCoachView } from './features/health-coach/HealthCoachView';
import { LactationView } from './features/lactation/LactationView';
import { AttendanceView } from './features/attendance/AttendanceView';
import { FinanceView } from './features/finance/FinanceView';
import { DebtView } from './features/debt/DebtView';
import { ExamsView } from './features/exams/ExamsView';
import { ExamResultsView } from './features/examResults/ExamResultsView';
import { CredentialsView } from './features/credentials/CredentialsView';
import { ShipmentsView } from './features/shipments/ShipmentsView';
import { HrView } from './features/hr/HrView';
import { DepartmentsView } from './features/departments/DepartmentsView';
import { ReportsView } from './features/reports/ReportsView';
import { SettingsView } from './features/settings/SettingsView';
import { AuditLogsView } from './features/audit/AuditLogsView';
import { SyncLogsView } from './features/sync/SyncLogsView';

export function App() {
  const users = erpService.getUsers();
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(users[0] || null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const appSettings = erpService.getAppSettings();

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  const tabTitles: Record<string, string> = {
    dashboard: 'Tổng Quan Hệ Thống ERP',
    customers: 'Quản Lý Khách Hàng',
    sales: 'Bán Hàng & Đơn Đăng Ký',
    courses: 'Khóa Học Dinh Dưỡng & Giảm Mỡ',
    classes: 'Lớp Học',
    students: 'Học Viên & Mã 001 - 100',
    institutes: 'Viện Đào Tạo',
    doctors: 'Bác Sĩ & Chuyên Gia Y Khoa',
    sessions: 'Lịch Giảng Dạy & Buổi Học',
    health_coach: 'Phòng Health Coach',
    lactation: 'Phòng Kích Sữa',
    attendance: 'Điểm Danh Học Viên',
    finance: 'Tài Chính & Thu Phí',
    debt: 'Công Nợ Học Phí',
    exams: 'Thi Cử & Bài Kiểm Tra',
    exam_results: 'Kết Quả Thi',
    credentials: 'Giấy Chứng Nhận & Chứng Chỉ',
    shipments: 'Vận Chuyển Giấy Tờ',
    hr: 'Quản Lý Nhân Sự',
    departments: '8 Phòng Ban Công Ty',
    reports: 'Báo Cáo Doanh Thu Tổng',
    settings: 'Cài Đặt & Apps Script',
    audit_logs: 'Nhật Ký Hoạt Động',
    sync_logs: 'Nhật Ký Đồng Bộ'
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'customers': return <CustomersView currentUser={currentUser} setActiveTab={setActiveTab} />;
      case 'sales': return <SalesView currentUser={currentUser} />;
      case 'courses': return <CoursesView />;
      case 'classes': return <ClassesView currentUser={currentUser} />;
      case 'students': return <StudentsView currentUser={currentUser} />;
      case 'institutes': return <InstitutesView />;
      case 'doctors': return <DoctorsView />;
      case 'sessions': return <ClassSessionsView />;
      case 'health_coach': return <HealthCoachView />;
      case 'lactation': return <LactationView />;
      case 'attendance': return <AttendanceView currentUser={currentUser} />;
      case 'finance': return <FinanceView currentUser={currentUser} />;
      case 'debt': return <DebtView />;
      case 'exams': return <ExamsView currentUser={currentUser} />;
      case 'exam_results': return <ExamResultsView currentUser={currentUser} />;
      case 'credentials': return <CredentialsView currentUser={currentUser} />;
      case 'shipments': return <ShipmentsView />;
      case 'hr': return <HrView />;
      case 'departments': return <DepartmentsView />;
      case 'reports': return <ReportsView />;
      case 'settings': return <SettingsView />;
      case 'audit_logs': return <AuditLogsView />;
      case 'sync_logs': return <SyncLogsView />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7FA] text-[#3A2630] flex flex-col relative font-sans">
      <FloatingBackgroundShapes />

      <div className="flex flex-1 relative z-10">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentUser={currentUser}
          onLogout={() => setCurrentUser(null)}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        <div className="flex-1 flex flex-col lg:pl-72">
          <Header
            setIsOpen={setIsSidebarOpen}
            currentUser={currentUser}
            activeTitle={tabTitles[activeTab] || 'Fresh & Fit ERP'}
            appSettings={appSettings}
          />

          <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
