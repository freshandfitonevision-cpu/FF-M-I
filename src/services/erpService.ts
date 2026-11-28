import {
  Department, UserProfile, Employee, Customer, Course, ServicePackage,
  Order, OrderItem, Student, ClassEntity, Enrollment, ClassMemberCode,
  Institute, Doctor, InstituteDoctor, ClassSession, SessionStaffAssignment,
  HealthCoach, CoachAssignment, Payment, DebtInstallment, Attendance,
  Exam, ExamResult, Credential, Shipment, AuditLog, SyncLog, ReportExport, AppSettings
} from '../types/erp';

const STORAGE_PREFIX = 'fresh_fit_erp_v1_';

// Initial Seed Data
const initialDepartments: Department[] = [
  { department_id: 'dept_sales', department_code: 'SALES', department_name: 'Phòng Bán Hàng', description: 'Tiếp nhận khách hàng, tư vấn khóa học và gói giảm cân', manager_uid: 'u_sales_mgr', is_active: true },
  { department_id: 'dept_admissions', department_code: 'ADM', department_name: 'Phòng Tuyển Sinh', description: 'Xếp lớp, quản lý học viên, lịch học và viện', manager_uid: 'u_adm_mgr', is_active: true },
  { department_id: 'dept_accounting', department_code: 'ACC', department_name: 'Phòng Kế Toán', description: 'Quản lý học phí, thanh toán, doanh thu và công nợ', manager_uid: 'u_acc_mgr', is_active: true },
  { department_id: 'dept_hr', department_code: 'HR', department_name: 'Phòng Hành Chính Nhân Sự', description: 'Quản lý nhân viên, phòng ban và phân quyền tài khoản', manager_uid: 'u_hr_mgr', is_active: true },
  { department_id: 'dept_mkt', department_code: 'MKT', department_name: 'Phòng Marketing', description: 'Chiến dịch, nguồn khách hàng và phễu chuyển đổi', manager_uid: 'u_mkt_mgr', is_active: true },
  { department_id: 'dept_hc', department_code: 'HC', department_name: 'Phòng Health Coach', description: 'Chăm sóc khách hàng giảm mỡ và huấn luyện viên', manager_uid: 'u_hc_mgr', is_active: true },
  { department_id: 'dept_lac', department_code: 'LAC', department_name: 'Phòng Kích Sữa', description: 'Chăm sóc và tư vấn dịch vụ kích sữa khoa học', manager_uid: 'u_lac_mgr', is_active: true },
  { department_id: 'dept_dir', department_code: 'DIR', department_name: 'Phòng Giám Đốc', description: 'Ban Giám Đốc và quản trị chiến lược doanh nghiệp', manager_uid: 'u_dir_mgr', is_active: true },
];

const initialUsers: UserProfile[] = [
  { uid: 'u_admin', full_name: 'Nguyễn Văn Quản Trị', email: 'admin@freshandfit.vn', phone: '0901112233', role: 'admin', department_id: 'dept_dir', employee_id: 'emp_001', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_director', full_name: 'Dr. Hoàng Minh', email: 'director@freshandfit.vn', phone: '0902223344', role: 'director', department_id: 'dept_dir', employee_id: 'emp_002', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_sales', full_name: 'Trần Thị Bích', email: 'sales@freshandfit.vn', phone: '0903334455', role: 'sales', department_id: 'dept_sales', employee_id: 'emp_003', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_admissions', full_name: 'Lê Văn Tuấn', email: 'tuyensinh@freshandfit.vn', phone: '0904445566', role: 'admissions', department_id: 'dept_admissions', employee_id: 'emp_004', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_accountant', full_name: 'Phạm Thị Mai', email: 'ketoan@freshandfit.vn', phone: '0905556677', role: 'accountant', department_id: 'dept_accounting', employee_id: 'emp_005', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_hr', full_name: 'Vũ Thị Hạnh', email: 'hr@freshandfit.vn', phone: '0906667788', role: 'hr', department_id: 'dept_hr', employee_id: 'emp_006', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_marketing', full_name: 'Đỗ Quang Vinh', email: 'marketing@freshandfit.vn', phone: '0907778899', role: 'marketing', department_id: 'dept_mkt', employee_id: 'emp_007', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_healthcoach', full_name: 'Coach Mai Phương', email: 'coach@freshandfit.vn', phone: '0908889900', role: 'health_coach', department_id: 'dept_hc', employee_id: 'emp_008', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_lactation', full_name: 'Y sĩ Thanh Thảo', email: 'kichsua@freshandfit.vn', phone: '0909990011', role: 'lactation', department_id: 'dept_lac', employee_id: 'emp_009', account_status: 'active', last_login_at: new Date().toISOString() },
  { uid: 'u_lecturer', full_name: 'PGS.TS Trần Nam', email: 'giangvien@freshandfit.vn', phone: '0901234567', role: 'lecturer', department_id: 'dept_admissions', employee_id: 'emp_010', account_status: 'active', last_login_at: new Date().toISOString() },
];

const initialEmployees: Employee[] = [
  { employee_id: 'emp_001', employee_code: 'FF001', full_name: 'Nguyễn Văn Quản Trị', phone: '0901112233', email: 'admin@freshandfit.vn', department_id: 'dept_dir', position: 'CTO', employment_status: 'working', start_date: '2025-01-01' },
  { employee_id: 'emp_002', employee_code: 'FF002', full_name: 'Dr. Hoàng Minh', phone: '0902223344', email: 'director@freshandfit.vn', department_id: 'dept_dir', position: 'Giám Đốc Điều Hành', employment_status: 'working', start_date: '2025-01-01' },
  { employee_id: 'emp_003', employee_code: 'FF003', full_name: 'Trần Thị Bích', phone: '0903334455', email: 'sales@freshandfit.vn', department_id: 'dept_sales', position: 'Trưởng Nhóm Bán Hàng', employment_status: 'working', start_date: '2025-02-15' },
  { employee_id: 'emp_004', employee_code: 'FF004', full_name: 'Lê Văn Tuấn', phone: '0904445566', email: 'tuyensinh@freshandfit.vn', department_id: 'dept_admissions', position: 'Chuyên Viên Tuyển Sinh', employment_status: 'working', start_date: '2025-03-01' },
  { employee_id: 'emp_005', employee_code: 'FF005', full_name: 'Phạm Thị Mai', phone: '0905556677', email: 'ketoan@freshandfit.vn', department_id: 'dept_accounting', position: 'Kế Toán Trưởng', employment_status: 'working', start_date: '2025-01-10' },
  { employee_id: 'emp_006', employee_code: 'FF006', full_name: 'Vũ Thị Hạnh', phone: '0906667788', email: 'hr@freshandfit.vn', department_id: 'dept_hr', position: 'Chuyên Viên HCNS', employment_status: 'working', start_date: '2025-04-01' },
  { employee_id: 'emp_007', employee_code: 'FF007', full_name: 'Đỗ Quang Vinh', phone: '0907778899', email: 'marketing@freshandfit.vn', department_id: 'dept_mkt', position: 'Trưởng Phòng MKT', employment_status: 'working', start_date: '2025-02-01' },
  { employee_id: 'emp_008', employee_code: 'FF008', full_name: 'Coach Mai Phương', phone: '0908889900', email: 'coach@freshandfit.vn', department_id: 'dept_hc', position: 'Senior Health Coach', employment_status: 'working', start_date: '2025-05-15' },
  { employee_id: 'emp_009', employee_code: 'FF009', full_name: 'Y sĩ Thanh Thảo', phone: '0909990011', email: 'kichsua@freshandfit.vn', department_id: 'dept_lac', position: 'Chuyên Viên Kích Sữa', employment_status: 'working', start_date: '2025-06-01' },
  { employee_id: 'emp_010', employee_code: 'FF010', full_name: 'PGS.TS Trần Nam', phone: '0901234567', email: 'giangvien@freshandfit.vn', department_id: 'dept_admissions', position: 'Giảng Viên Y Khoa', employment_status: 'working', start_date: '2025-01-15' },
];

const initialCustomers: Customer[] = [
  { customer_id: 'cus_001', full_name: 'Nguyễn Thị Hoa', phone: '0912345678', email: 'hoanv@gmail.com', date_of_birth: '1992-08-15', customer_need: 'weight_loss', customer_source: 'facebook', campaign_name: 'Giảm Mỡ Đông 2026', assigned_sales_uid: 'u_sales', customer_status: 'registered', address: '123 Cầu Giấy, Hà Nội', shipping_address: '123 Cầu Giấy, Hà Nội', notes: 'Khách muốn giảm 8kg sau sinh', is_demo: true, created_at: '2026-11-01T10:00:00Z', updated_at: '2026-11-01T10:00:00Z' },
  { customer_id: 'cus_002', full_name: 'Trần Văn Hùng', phone: '0923456789', email: 'hungtv@yahoo.com', date_of_birth: '1988-03-20', customer_need: 'nutrition_training', customer_source: 'tiktok', campaign_name: 'Học Viện Dinh Dưỡng K20', assigned_sales_uid: 'u_sales', customer_status: 'registered', address: '45 Nguyễn Trãi, Thanh Xuân, Hà Nội', shipping_address: '45 Nguyễn Trãi, Thanh Xuân, Hà Nội', notes: 'Muốn học chứng chỉ dinh dưỡng y khoa', is_demo: true, created_at: '2026-11-02T11:00:00Z', updated_at: '2026-11-02T11:00:00Z' },
  { customer_id: 'cus_003', full_name: 'Lê Thu Trang', phone: '0934567890', email: 'tranglt@gmail.com', date_of_birth: '1995-12-05', customer_need: 'lactation', customer_source: 'zalo', campaign_name: 'Kích Sữa Khoa Học', assigned_sales_uid: 'u_sales', customer_status: 'registered', address: '78 Lê Lợi, Quận 1, TP.HCM', shipping_address: '78 Lê Lợi, Quận 1, TP.HCM', notes: 'Cần tư vấn kích sữa tắc tia sữa', is_demo: true, created_at: '2026-11-03T14:30:00Z', updated_at: '2026-11-03T14:30:00Z' },
  { customer_id: 'cus_004', full_name: 'Phạm Minh Quân', phone: '0945678901', email: 'quanpm@gmail.com', date_of_birth: '1990-07-11', customer_need: 'weight_loss', customer_source: 'website', campaign_name: 'Sức Khỏe Vàng', assigned_sales_uid: 'u_sales', customer_status: 'contacted', address: '12 Phan Chu Trinh, Hoàn Kiếm, Hà Nội', shipping_address: '12 Phan Chu Trinh, Hoàn Kiếm, Hà Nội', notes: 'Quan tâm gói giảm mỡ 3 tháng', is_demo: true, created_at: '2026-11-20T09:15:00Z', updated_at: '2026-11-20T09:15:00Z' },
  { customer_id: 'cus_005', full_name: 'Hoàng Thị Lan', phone: '0956789012', email: 'lanht@gmail.com', date_of_birth: '1993-04-25', customer_need: 'nutrition_training', customer_source: 'referral', campaign_name: 'Giới Thiệu Bạn Bè', assigned_sales_uid: 'u_sales', customer_status: 'new', address: '56 Hai Bà Trưng, Đà Nẵng', shipping_address: '56 Hai Bà Trưng, Đà Nẵng', notes: 'Bạn cũ giới thiệu học lớp dinh dưỡng', is_demo: true, created_at: '2026-11-25T16:00:00Z', updated_at: '2026-11-25T16:00:00Z' },
];

const initialCourses: Course[] = [
  { course_id: 'course_001', course_code: 'DD01', course_name: 'Dinh Dưỡng Y Khoa Căn Bản', course_category: 'nutrition', description: 'Kiến thức nền tảng về dinh dưỡng học và chuyển hóa năng lượng chuẩn y khoa.', default_tuition: 4500000, course_status: 'active' },
  { course_id: 'course_002', course_code: 'DD02', course_name: 'Dinh Dưỡng Trị Liệu Bệnh Lý', course_category: 'advanced', description: 'Ứng dụng dinh dưỡng hỗ trợ điều trị tiểu đường, mỡ máu, huyết áp cao.', default_tuition: 6800000, course_status: 'active' },
  { course_id: 'course_003', course_code: 'KS01', course_name: 'Chuyên Gia Kích Sữa & Chăm Sóc Mẹ Bé', course_category: 'lactation', description: 'Phương pháp kích sữa tự nhiên, thông tuyến sữa và dinh dưỡng cho mẹ sau sinh.', default_tuition: 5200000, course_status: 'active' },
];

const initialServicePackages: ServicePackage[] = [
  { service_package_id: 'pkg_001', package_code: 'GM01', package_name: 'Gói Giảm Mỡ Khoa Học 3 Tháng', service_type: 'weight_loss', duration_months: 3, price: 6000000, description: 'Đồng hành 1-1 cùng Health Coach, thực đơn cá nhân hóa và đo lường body composition.', package_status: 'active' },
  { service_package_id: 'pkg_002', package_code: 'GM02', package_name: 'Gói Giảm Mỡ Chuyên Sâu 6 Tháng', service_type: 'weight_loss', duration_months: 6, price: 10500000, description: 'Liệu trình toàn diện giảm mỡ nội tạng, phục hồi trao đổi chất và định hình vóc dáng.', package_status: 'active' },
  { service_package_id: 'pkg_003', package_code: 'KS02', package_name: 'Gói Tư Vấn & Kích Sữa Cấp Tốc', service_type: 'lactation', duration_months: 1, price: 2500000, description: 'Hỗ trợ gọi sữa về nhanh, xử lý tắc tia sữa tại nhà hoặc trực tuyến.', package_status: 'active' },
];

const initialClasses: ClassEntity[] = [
  { class_id: 'class_001', class_code: 'K20-DD', class_name: 'Lớp Dinh Dưỡng Y Khoa K20', class_type: 'nutrition_training', course_id: 'course_001', start_date: '2026-12-01', end_date: '2027-02-28', capacity: 80, enrolled_count: 2, class_status: 'active', admission_manager_uid: 'u_admissions', health_coach_manager_uid: 'u_healthcoach', location: 'Phòng học viện trực tuyến Zoom & Cơ sở Hà Nội', is_demo: true },
  { class_id: 'class_002', class_code: 'K15-GM', class_name: 'Lớp Giảm Mỡ Khoa Học Tháng 12/2026', class_type: 'weight_loss', service_package_id: 'pkg_001', start_date: '2026-12-05', end_date: '2027-03-05', capacity: 100, enrolled_count: 1, class_status: 'active', admission_manager_uid: 'u_admissions', health_coach_manager_uid: 'u_healthcoach', location: 'Viện Dinh Dưỡng & App Fresh & Fit', is_demo: true },
  { class_id: 'class_003', class_code: 'K08-KS', class_name: 'Lớp Kích Sữa Mẹ & Bé K08', class_type: 'lactation', service_package_id: 'pkg_003', start_date: '2026-12-10', end_date: '2027-01-10', capacity: 50, enrolled_count: 1, class_status: 'planned', admission_manager_uid: 'u_admissions', health_coach_manager_uid: 'u_healthcoach', location: 'Cơ sở TP.HCM', is_demo: true },
];

const initialInstitutes: Institute[] = [
  { institute_id: 'inst_001', institute_name: 'Viện Nghiên Cứu Dinh Dưỡng & Sức Khỏe Cộng Đồng', address: 'Số 1 Tôn Thất Tùng, Đống Đa, Hà Nội', phone: '02438523333', contact_person: 'PGS.TS Nguyễn Văn Viện', institute_status: 'active' },
  { institute_id: 'inst_002', institute_name: 'Trung Tâm Y Học Vận Động & Chuyển Hóa', address: 'Số 20 Nguyễn Chí Thanh, Ba Đình, Hà Nội', phone: '02437734444', contact_person: 'BS.CKII Trần Thị Khoa', institute_status: 'active' },
];

const initialDoctors: Doctor[] = [
  { doctor_id: 'doc_001', full_name: 'PGS.TS Trần Nam', phone: '0901234567', email: 'trannam@vien.vn', specialty: 'Dinh dưỡng lâm sàng', doctor_status: 'active' },
  { doctor_id: 'doc_002', full_name: 'BS.CKI Lê Hoàng Long', phone: '0902345678', email: 'longlh@vien.vn', specialty: 'Nội tiết & Chuyển hóa', doctor_status: 'active' },
  { doctor_id: 'doc_003', full_name: 'ThS.BS Nguyễn Thu Hà', phone: '0903456789', email: 'hant@vien.vn', specialty: 'Sơ sinh & Sữa mẹ', doctor_status: 'active' },
];

const initialInstituteDoctors: InstituteDoctor[] = [
  { relationship_id: 'rel_001', institute_id: 'inst_001', doctor_id: 'doc_001', active_from: '2025-01-01', active_to: '2027-12-31', relationship_status: 'active' },
  { relationship_id: 'rel_002', institute_id: 'inst_001', doctor_id: 'doc_002', active_from: '2025-01-01', active_to: '2027-12-31', relationship_status: 'active' },
  { relationship_id: 'rel_003', institute_id: 'inst_002', doctor_id: 'doc_003', active_from: '2025-06-01', active_to: '2027-12-31', relationship_status: 'active' },
];

const initialHealthCoaches: HealthCoach[] = [
  { coach_id: 'coach_001', employee_id: 'emp_008', full_name: 'Coach Mai Phương', phone: '0908889900', coach_level: 'senior', coach_status: 'active' },
  { coach_id: 'coach_002', employee_id: 'emp_003', full_name: 'Coach Hoàng Anh', phone: '0911223344', coach_level: 'expert', coach_status: 'active' },
];

const initialOrders: Order[] = [
  { order_id: 'ord_001', order_code: 'FF20261101', customer_id: 'cus_001', sales_uid: 'u_sales', order_status: 'confirmed', currency: 'VND', subtotal: 6000000, discount_amount: 0, total_amount: 6000000, amount_paid: 3000000, outstanding_amount: 3000000, sold_at: '2026-11-01T10:30:00Z', is_demo: true, created_at: '2026-11-01T10:30:00Z' },
  { order_id: 'ord_002', order_code: 'FF20261102', customer_id: 'cus_002', sales_uid: 'u_sales', order_status: 'confirmed', currency: 'VND', subtotal: 4500000, discount_amount: 500000, total_amount: 4000000, amount_paid: 4000000, outstanding_amount: 0, sold_at: '2026-11-02T11:30:00Z', is_demo: true, created_at: '2026-11-02T11:30:00Z' },
];

const initialOrderItems: OrderItem[] = [
  { order_item_id: 'item_001', order_id: 'ord_001', product_type: 'weight_loss', product_id: 'pkg_001', product_name_snapshot: 'Gói Giảm Mỡ Khoa Học 3 Tháng', quantity: 1, unit_price: 6000000, line_total: 6000000, target_class_id: 'class_002' },
  { order_item_id: 'item_002', order_id: 'ord_002', product_type: 'course', product_id: 'course_001', product_name_snapshot: 'Dinh Dưỡng Y Khoa Căn Bản', quantity: 1, unit_price: 4500000, line_total: 4000000, target_class_id: 'class_001' },
];

const initialStudents: Student[] = [
  { student_id: 'stu_001', customer_id: 'cus_001', full_name: 'Nguyễn Thị Hoa', phone: '0912345678', email: 'hoanv@gmail.com', date_of_birth: '1992-08-15', address: '123 Cầu Giấy, Hà Nội', student_status: 'studying', is_demo: true, created_at: '2026-11-01T11:00:00Z' },
  { student_id: 'stu_002', customer_id: 'cus_002', full_name: 'Trần Văn Hùng', phone: '0923456789', email: 'hungtv@yahoo.com', date_of_birth: '1988-03-20', address: '45 Nguyễn Trãi, Hà Nội', student_status: 'studying', is_demo: true, created_at: '2026-11-02T12:00:00Z' },
  { student_id: 'stu_003', customer_id: 'cus_003', full_name: 'Lê Thu Trang', phone: '0934567890', email: 'tranglt@gmail.com', date_of_birth: '1995-12-05', address: '78 Lê Lợi, TP.HCM', student_status: 'studying', is_demo: true, created_at: '2026-11-03T15:00:00Z' },
];

const initialEnrollments: Enrollment[] = [
  { enrollment_id: 'enr_001', student_id: 'stu_001', customer_id: 'cus_001', order_id: 'ord_001', order_item_id: 'item_001', class_id: 'class_002', student_code: '001', enrollment_status: 'studying', financial_status: 'partial', enrolled_at: '2026-11-01T11:15:00Z', assigned_by: 'u_admissions' },
  { enrollment_id: 'enr_002', student_id: 'stu_002', customer_id: 'cus_002', order_id: 'ord_002', order_item_id: 'item_002', class_id: 'class_001', student_code: '001', enrollment_status: 'studying', financial_status: 'paid', enrolled_at: '2026-11-02T12:15:00Z', assigned_by: 'u_admissions' },
  { enrollment_id: 'enr_003', student_id: 'stu_003', customer_id: 'cus_003', order_id: 'ord_001', order_item_id: 'item_001', class_id: 'class_003', student_code: '001', enrollment_status: 'registered', financial_status: 'unpaid', enrolled_at: '2026-11-03T15:15:00Z', assigned_by: 'u_admissions' },
];

const initialClassMemberCodes: ClassMemberCode[] = [
  { reservation_id: 'class_002_001', class_id: 'class_002', student_code: '001', enrollment_id: 'enr_001', reservation_status: 'active', reserved_at: '2026-11-01T11:15:00Z' },
  { reservation_id: 'class_001_001', class_id: 'class_001', student_code: '001', enrollment_id: 'enr_002', reservation_status: 'active', reserved_at: '2026-11-02T12:15:00Z' },
  { reservation_id: 'class_003_001', class_id: 'class_003', student_code: '001', enrollment_id: 'enr_003', reservation_status: 'active', reserved_at: '2026-11-03T15:15:00Z' },
];

const initialPayments: Payment[] = [
  { payment_id: 'pay_001', order_id: 'ord_001', amount: 3000000, currency: 'VND', payment_method: 'bank_transfer', payment_status: 'confirmed', received_at: '2026-11-01T11:00:00Z', reference_number: 'FT26305ABC', received_by: 'u_accountant', provider_name: 'manual' },
  { payment_id: 'pay_002', order_id: 'ord_002', amount: 4000000, currency: 'VND', payment_method: 'bank_transfer', payment_status: 'confirmed', received_at: '2026-11-02T12:00:00Z', reference_number: 'FT26306XYZ', received_by: 'u_accountant', provider_name: 'manual' },
];

const initialDebtInstallments: DebtInstallment[] = [
  { installment_id: 'ins_001', order_id: 'ord_001', customer_id: 'cus_001', amount_due: 3000000, amount_paid: 0, due_date: '2026-12-01', installment_status: 'unpaid', collector_uid: 'u_accountant', next_contact_at: '2026-11-28' },
];

const initialClassSessions: ClassSession[] = [
  { session_id: 'ses_001', class_id: 'class_001', session_number: 1, session_title: 'Buổi 1: Tổng quan dinh dưỡng y khoa', start_at: '2026-12-01T09:00:00Z', end_at: '2026-12-01T11:30:00Z', institute_id: 'inst_001', location: 'Zoom Room 1', session_status: 'scheduled' },
  { session_id: 'ses_002', class_id: 'class_002', session_number: 1, session_title: 'Buổi 1: Khảo sát body composition & thiết lập mục tiêu', start_at: '2026-12-05T14:00:00Z', end_at: '2026-12-05T16:30:00Z', institute_id: 'inst_001', location: 'Viện Dinh Dưỡng', session_status: 'scheduled' },
];

const initialAttendance: Attendance[] = [
  { attendance_id: 'att_001', class_id: 'class_001', session_id: 'ses_001', enrollment_id: 'enr_002', student_code: '001', attendance_status: 'present', marked_by: 'u_admissions', marked_at: '2026-12-01T09:15:00Z', notes: 'Đi học đúng giờ' },
];

const initialExams: Exam[] = [
  { exam_id: 'exam_001', class_id: 'class_001', course_id: 'course_001', exam_name: 'Kiểm Tra Cuối Khóa Dinh Dưỡng Căn Bản', exam_type: 'certificate_exam', max_score: 100, pass_score: 60, exam_date: '2027-02-25', exam_status: 'planned', created_by: 'u_admissions' },
];

const initialExamResults: ExamResult[] = [];
const initialCredentials: Credential[] = [];
const initialShipments: Shipment[] = [];
const initialAuditLogs: AuditLog[] = [
  { log_id: 'log_001', actor_uid: 'u_admin', actor_role: 'admin', action: 'create', collection_name: 'system', document_id: 'init', reason: 'Khởi tạo hệ thống ERP Fresh & Fit Academy', source: 'system', created_at: new Date().toISOString() }
];
const initialSyncLogs: SyncLog[] = [];
const initialReportExports: ReportExport[] = [];
const initialAppSettings: AppSettings = {
  setting_id: 'general',
  company_name: 'Cơ sở Dịch vụ Tư vấn Sức khỏe Fresh and Fit',
  currency: 'VND',
  timezone: 'Asia/Ho_Chi_Minh',
  default_class_capacity: 100,
  min_student_code: 1,
  max_student_code: 100,
  spreadsheet_id: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
  integration_status: 'connected',
  gas_web_app_url: 'https://script.google.com/macros/s/AKfycbz_mock_freshfit_webapp/exec'
};

// Generic LocalStorage helper with fallback & persistence
export function getCollection<T>(key: string, initialData: T[]): T[] {
  try {
    const stored = localStorage.getItem(STORAGE_PREFIX + key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
  }
  // Initialize storage with default
  saveCollection(key, initialData);
  return initialData;
}

export function saveCollection<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
}

// Service methods for ERP
export const erpService = {
  // Departments
  getDepartments: () => getCollection<Department>('departments', initialDepartments),
  saveDepartments: (items: Department[]) => saveCollection('departments', items),

  // Users
  getUsers: () => getCollection<UserProfile>('users', initialUsers),
  saveUsers: (items: UserProfile[]) => saveCollection('users', items),

  // Employees
  getEmployees: () => getCollection<Employee>('employees', initialEmployees),
  saveEmployees: (items: Employee[]) => saveCollection('employees', items),

  // Customers
  getCustomers: () => getCollection<Customer>('customers', initialCustomers),
  saveCustomers: (items: Customer[]) => saveCollection('customers', items),
  addCustomer: (customer: Customer, actorUid: string, actorRole: any) => {
    const list = erpService.getCustomers();
    const newList = [customer, ...list];
    erpService.saveCustomers(newList);
    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'create',
      collection_name: 'customers',
      document_id: customer.customer_id,
      after_data: customer,
      reason: 'Thêm mới khách hàng',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return customer;
  },
  updateCustomer: (customer: Customer, actorUid: string, actorRole: any) => {
    const list = erpService.getCustomers();
    const old = list.find(c => c.customer_id === customer.customer_id);
    const newList = list.map(c => c.customer_id === customer.customer_id ? { ...customer, updated_at: new Date().toISOString() } : c);
    erpService.saveCustomers(newList);
    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'update',
      collection_name: 'customers',
      document_id: customer.customer_id,
      before_data: old,
      after_data: customer,
      reason: 'Cập nhật thông tin khách hàng',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return customer;
  },

  // Courses
  getCourses: () => getCollection<Course>('courses', initialCourses),
  saveCourses: (items: Course[]) => saveCollection('courses', items),
  addCourse: (course: Course) => {
    const list = erpService.getCourses();
    erpService.saveCourses([course, ...list]);
    return course;
  },

  // Service Packages
  getServicePackages: () => getCollection<ServicePackage>('service_packages', initialServicePackages),
  saveServicePackages: (items: ServicePackage[]) => saveCollection('service_packages', items),

  // Orders
  getOrders: () => getCollection<Order>('orders', initialOrders),
  saveOrders: (items: Order[]) => saveCollection('orders', items),
  getOrderItems: () => getCollection<OrderItem>('order_items', initialOrderItems),
  saveOrderItems: (items: OrderItem[]) => saveCollection('order_items', items),

  createOrder: (order: Order, items: OrderItem[], actorUid: string, actorRole: any) => {
    const orders = erpService.getOrders();
    const orderItems = erpService.getOrderItems();
    erpService.saveOrders([order, ...orders]);
    erpService.saveOrderItems([...items, ...orderItems]);

    // Also update customer status to registered if applicable
    const customers = erpService.getCustomers();
    const updatedCusts = customers.map(c => c.customer_id === order.customer_id ? { ...c, customer_status: 'registered' as const } : c);
    erpService.saveCustomers(updatedCusts);

    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'create',
      collection_name: 'orders',
      document_id: order.order_id,
      after_data: { order, items },
      reason: 'Tạo đơn đăng ký mới',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return order;
  },

  // Students
  getStudents: () => getCollection<Student>('students', initialStudents),
  saveStudents: (items: Student[]) => saveCollection('students', items),
  addStudent: (student: Student) => {
    const list = erpService.getStudents();
    erpService.saveStudents([student, ...list]);
    return student;
  },

  // Classes
  getClasses: () => getCollection<ClassEntity>('classes', initialClasses),
  saveClasses: (items: ClassEntity[]) => saveCollection('classes', items),
  addClass: (cls: ClassEntity, actorUid: string, actorRole: any) => {
    const list = erpService.getClasses();
    erpService.saveClasses([cls, ...list]);
    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'create',
      collection_name: 'classes',
      document_id: cls.class_id,
      after_data: cls,
      reason: 'Tạo lớp học mới',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return cls;
  },

  // Enrollments & Student Codes (001-100 unique per class)
  getEnrollments: () => getCollection<Enrollment>('enrollments', initialEnrollments),
  saveEnrollments: (items: Enrollment[]) => saveCollection('enrollments', items),
  getClassMemberCodes: () => getCollection<ClassMemberCode>('class_member_codes', initialClassMemberCodes),
  saveClassMemberCodes: (items: ClassMemberCode[]) => saveCollection('class_member_codes', items),

  assignStudentToClass: (enrollment: Enrollment, requestedCode: string, actorUid: string, actorRole: any) => {
    const classes = erpService.getClasses();
    const cls = classes.find(c => c.class_id === enrollment.class_id);
    if (!cls) throw new Error('Không tìm thấy lớp học');

    if (cls.enrolled_count >= cls.capacity) {
      throw new Error(`Lớp học đã đủ sức chứa tối đa (${cls.capacity} học viên).`);
    }

    const memberCodes = erpService.getClassMemberCodes();
    // Validate student code format and uniqueness within class
    const codeNum = parseInt(requestedCode, 10);
    if (isNaN(codeNum) || codeNum < 1 || codeNum > 100) {
      throw new Error('Mã học viên trong lớp phải từ 001 đến 100.');
    }
    const formattedCode = codeNum.toString().padStart(3, '0');

    const existingCodeInClass = memberCodes.find(m => m.class_id === enrollment.class_id && m.student_code === formattedCode && m.reservation_status === 'active');
    if (existingCodeInClass) {
      throw new Error(`Mã học viên ${formattedCode} đã được sử dụng trong lớp này. Vui lòng chọn mã khác.`);
    }

    // Save enrollment with formatted code
    const newEnrollment = { ...enrollment, student_code: formattedCode };
    const enrollments = erpService.getEnrollments();
    erpService.saveEnrollments([newEnrollment, ...enrollments]);

    // Save reservation
    const reservation: ClassMemberCode = {
      reservation_id: `${enrollment.class_id}_${formattedCode}`,
      class_id: enrollment.class_id,
      student_code: formattedCode,
      enrollment_id: enrollment.enrollment_id,
      reservation_status: 'active',
      reserved_at: new Date().toISOString()
    };
    erpService.saveClassMemberCodes([reservation, ...memberCodes]);

    // Update class enrolled count
    const updatedClasses = classes.map(c => c.class_id === enrollment.class_id ? { ...c, enrolled_count: c.enrolled_count + 1 } : c);
    erpService.saveClasses(updatedClasses);

    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'create',
      collection_name: 'enrollments',
      document_id: enrollment.enrollment_id,
      after_data: { enrollment: newEnrollment, code: formattedCode },
      reason: `Xếp học viên vào lớp ${cls.class_name} với mã ${formattedCode}`,
      source: 'web_app',
      created_at: new Date().toISOString()
    });

    return newEnrollment;
  },

  updateStudentCode: (enrollmentId: string, newCodeStr: string, actorUid: string, actorRole: any) => {
    const enrollments = erpService.getEnrollments();
    const enr = enrollments.find(e => e.enrollment_id === enrollmentId);
    if (!enr) throw new Error('Không tìm thấy thông tin đăng ký lớp');

    const codeNum = parseInt(newCodeStr, 10);
    if (isNaN(codeNum) || codeNum < 1 || codeNum > 100) {
      throw new Error('Mã học viên phải từ 001 đến 100.');
    }
    const newCode = codeNum.toString().padStart(3, '0');

    const memberCodes = erpService.getClassMemberCodes();
    const conflict = memberCodes.find(m => m.class_id === enr.class_id && m.student_code === newCode && m.reservation_status === 'active' && m.enrollment_id !== enrollmentId);
    if (conflict) {
      throw new Error(`Mã học viên ${newCode} đã có người sử dụng trong lớp này.`);
    }

    const oldCode = enr.student_code;

    // Update enrollments
    const updatedEnrollments = enrollments.map(e => e.enrollment_id === enrollmentId ? { ...e, student_code: newCode } : e);
    erpService.saveEnrollments(updatedEnrollments);

    // Update reservations: release old code, reserve new code
    const updatedCodes = memberCodes.map(m => {
      if (m.enrollment_id === enrollmentId) {
        return { ...m, student_code: newCode, reservation_id: `${m.class_id}_${newCode}` };
      }
      return m;
    });
    erpService.saveClassMemberCodes(updatedCodes);

    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'update',
      collection_name: 'class_member_codes',
      document_id: enrollmentId,
      before_data: { student_code: oldCode },
      after_data: { student_code: newCode },
      reason: `Điều chỉnh mã học viên từ ${oldCode} sang ${newCode}`,
      source: 'web_app',
      created_at: new Date().toISOString()
    });

    return newCode;
  },

  // Institutes & Doctors
  getInstitutes: () => getCollection<Institute>('institutes', initialInstitutes),
  saveInstitutes: (items: Institute[]) => saveCollection('institutes', items),
  getDoctors: () => getCollection<Doctor>('doctors', initialDoctors),
  saveDoctors: (items: Doctor[]) => saveCollection('doctors', items),
  getInstituteDoctors: () => getCollection<InstituteDoctor>('institute_doctors', initialInstituteDoctors),
  saveInstituteDoctors: (items: InstituteDoctor[]) => saveCollection('institute_doctors', items),

  // Class Sessions & Staff
  getClassSessions: () => getCollection<ClassSession>('class_sessions', initialClassSessions),
  saveClassSessions: (items: ClassSession[]) => saveCollection('class_sessions', items),
  getSessionStaffAssignments: () => getCollection<SessionStaffAssignment>('session_staff_assignments', []),
  saveSessionStaffAssignments: (items: SessionStaffAssignment[]) => saveCollection('session_staff_assignments', items),

  // Health Coaches
  getHealthCoaches: () => getCollection<HealthCoach>('health_coaches', initialHealthCoaches),
  saveHealthCoaches: (items: HealthCoach[]) => saveCollection('health_coaches', items),
  getCoachAssignments: () => getCollection<CoachAssignment>('coach_assignments', []),
  saveCoachAssignments: (items: CoachAssignment[]) => saveCollection('coach_assignments', items),

  // Payments & Debt
  getPayments: () => getCollection<Payment>('payments', initialPayments),
  savePayments: (items: Payment[]) => saveCollection('payments', items),
  getDebtInstallments: () => getCollection<DebtInstallment>('debt_installments', initialDebtInstallments),
  saveDebtInstallments: (items: DebtInstallment[]) => saveCollection('debt_installments', items),

  confirmPayment: (payment: Payment, actorUid: string, actorRole: any) => {
    const payments = erpService.getPayments();
    const confirmedPayment = { ...payment, payment_status: 'confirmed' as const };
    erpService.savePayments([confirmedPayment, ...payments]);

    // Update order amount_paid and outstanding_amount
    const orders = erpService.getOrders();
    const order = orders.find(o => o.order_id === payment.order_id);
    if (order) {
      const newPaid = order.amount_paid + payment.amount;
      const newOutstanding = Math.max(0, order.total_amount - newPaid);
      const updatedOrders = orders.map(o => o.order_id === payment.order_id ? {
        ...o,
        amount_paid: newPaid,
        outstanding_amount: newOutstanding
      } : o);
      erpService.saveOrders(updatedOrders);
    }

    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'approve',
      collection_name: 'payments',
      document_id: payment.payment_id,
      after_data: confirmedPayment,
      reason: 'Xác nhận thanh toán học phí',
      source: 'web_app',
      created_at: new Date().toISOString()
    });

    return confirmedPayment;
  },

  // Attendance
  getAttendance: () => getCollection<Attendance>('attendance', initialAttendance),
  saveAttendance: (items: Attendance[]) => saveCollection('attendance', items),
  markAttendance: (record: Attendance, actorUid: string, actorRole: any) => {
    const list = erpService.getAttendance();
    const existingIndex = list.findIndex(a => a.class_id === record.class_id && a.session_id === record.session_id && a.enrollment_id === record.enrollment_id);
    let updated: Attendance[];
    if (existingIndex >= 0) {
      updated = list.map((item, idx) => idx === existingIndex ? record : item);
    } else {
      updated = [record, ...list];
    }
    erpService.saveAttendance(updated);
    return record;
  },

  // Exams & Results
  getExams: () => getCollection<Exam>('exams', initialExams),
  saveExams: (items: Exam[]) => saveCollection('exams', items),
  getExamResults: () => getCollection<ExamResult>('exam_results', initialExamResults),
  saveExamResults: (items: ExamResult[]) => saveCollection('exam_results', items),
  saveExamResult: (result: ExamResult, actorUid: string, actorRole: any) => {
    const list = erpService.getExamResults();
    const index = list.findIndex(r => r.result_id === result.result_id);
    let newList: ExamResult[];
    if (index >= 0) {
      newList = list.map((item, i) => i === index ? result : item);
    } else {
      newList = [result, ...list];
    }
    erpService.saveExamResults(newList);
    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'grade',
      collection_name: 'exam_results',
      document_id: result.result_id,
      after_data: result,
      reason: 'Nhập điểm thi và đánh giá kết quả học viên',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return result;
  },

  // Credentials & Shipments
  getCredentials: () => getCollection<Credential>('credentials', initialCredentials),
  saveCredentials: (items: Credential[]) => saveCollection('credentials', items),
  issueCredential: (cred: Credential, actorUid: string, actorRole: any) => {
    const list = erpService.getCredentials();
    erpService.saveCredentials([cred, ...list]);
    erpService.logAudit({
      log_id: 'log_' + Date.now(),
      actor_uid: actorUid,
      actor_role: actorRole,
      action: 'create',
      collection_name: 'credentials',
      document_id: cred.credential_id,
      after_data: cred,
      reason: 'Xác nhận cấp giấy chứng nhận / chứng chỉ',
      source: 'web_app',
      created_at: new Date().toISOString()
    });
    return cred;
  },

  getShipments: () => getCollection<Shipment>('shipments', initialShipments),
  saveShipments: (items: Shipment[]) => saveCollection('shipments', items),
  saveShipment: (ship: Shipment) => {
    const list = erpService.getShipments();
    const index = list.findIndex(s => s.shipment_id === ship.shipment_id);
    let newList: Shipment[];
    if (index >= 0) {
      newList = list.map((item, i) => i === index ? ship : item);
    } else {
      newList = [ship, ...list];
    }
    erpService.saveShipments(newList);
    return ship;
  },

  // Logs & Settings
  getAuditLogs: () => getCollection<AuditLog>('audit_logs', initialAuditLogs),
  logAudit: (log: AuditLog) => {
    const logs = erpService.getAuditLogs();
    saveCollection('audit_logs', [log, ...logs]);
  },

  getSyncLogs: () => getCollection<SyncLog>('sync_logs', initialSyncLogs),
  logSync: (log: SyncLog) => {
    const logs = erpService.getSyncLogs();
    saveCollection('sync_logs', [log, ...logs]);
  },

  getReportExports: () => getCollection<ReportExport>('report_exports', initialReportExports),
  saveReportExport: (exp: ReportExport) => {
    const list = erpService.getReportExports();
    saveCollection('report_exports', [exp, ...list]);
  },

  getAppSettings: () => {
    try {
      const stored = localStorage.getItem(STORAGE_PREFIX + 'app_settings');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return initialAppSettings;
  },
  saveAppSettings: (settings: AppSettings) => {
    localStorage.setItem(STORAGE_PREFIX + 'app_settings', JSON.stringify(settings));
  }
};
