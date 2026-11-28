export type UserRole = 
  | 'admin' 
  | 'director' 
  | 'sales' 
  | 'admissions' 
  | 'accountant' 
  | 'hr' 
  | 'marketing' 
  | 'health_coach' 
  | 'lactation' 
  | 'lecturer';

export interface Department {
  department_id: string;
  department_code: string;
  department_name: string;
  description: string;
  manager_uid: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface UserProfile {
  uid: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  department_id: string;
  employee_id: string;
  account_status: 'active' | 'inactive' | 'locked';
  last_login_at?: string;
}

export interface Employee {
  employee_id: string;
  employee_code: string;
  full_name: string;
  phone: string;
  email: string;
  department_id: string;
  position: string;
  employment_status: 'working' | 'resigned' | 'suspended';
  start_date: string;
}

export interface Customer {
  customer_id: string;
  full_name: string;
  phone: string;
  email: string;
  date_of_birth: string;
  customer_need: 'weight_loss' | 'nutrition_training' | 'lactation' | 'other';
  customer_source: 'facebook' | 'tiktok' | 'zalo' | 'website' | 'referral' | 'other';
  campaign_name: string;
  assigned_sales_uid: string;
  customer_status: 'new' | 'contacted' | 'registered' | 'transferred' | 'inactive';
  address: string;
  shipping_address: string;
  notes: string;
  is_demo?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  course_id: string;
  course_code: string;
  course_name: string;
  course_category: 'nutrition' | 'weight_loss' | 'lactation' | 'advanced';
  description: string;
  default_tuition: number;
  course_status: 'active' | 'inactive';
}

export interface ServicePackage {
  service_package_id: string;
  package_code: string;
  package_name: string;
  service_type: 'weight_loss' | 'lactation' | 'consultation';
  duration_months: number;
  price: number;
  description: string;
  package_status: 'active' | 'inactive';
}

export interface OrderItem {
  order_item_id: string;
  order_id: string;
  product_type: 'course' | 'weight_loss' | 'lactation';
  product_id: string;
  product_name_snapshot: string;
  quantity: number;
  unit_price: number;
  line_total: number;
  target_class_id?: string;
}

export interface Order {
  order_id: string;
  order_code: string;
  customer_id: string;
  sales_uid: string;
  order_status: 'draft' | 'confirmed' | 'cancelled';
  currency: string;
  subtotal: number;
  discount_amount: number;
  total_amount: number;
  amount_paid: number;
  outstanding_amount: number;
  sold_at: string;
  is_demo?: boolean;
  created_at?: string;
}

export interface Student {
  student_id: string;
  customer_id: string;
  full_name: string;
  phone: string;
  email: string;
  date_of_birth: string;
  address: string;
  student_status: 'studying' | 'completed' | 'suspended';
  is_demo?: boolean;
  created_at?: string;
}

export interface ClassEntity {
  class_id: string;
  class_code: string;
  class_name: string;
  class_type: 'nutrition_training' | 'weight_loss' | 'lactation';
  course_id?: string;
  service_package_id?: string;
  start_date: string;
  end_date: string;
  capacity: number;
  enrolled_count: number;
  class_status: 'planned' | 'active' | 'completed' | 'cancelled';
  admission_manager_uid: string;
  health_coach_manager_uid: string;
  location: string;
  is_demo?: boolean;
}

export interface Enrollment {
  enrollment_id: string;
  student_id: string;
  customer_id: string;
  order_id: string;
  order_item_id: string;
  class_id: string;
  student_code: string; // 001 - 100 unique per class
  enrollment_status: 'registered' | 'studying' | 'completed' | 'withdrawn';
  financial_status: 'unpaid' | 'partial' | 'paid';
  enrolled_at: string;
  assigned_by: string;
}

export interface ClassMemberCode {
  reservation_id: string;
  class_id: string;
  student_code: string;
  enrollment_id: string;
  reservation_status: 'active' | 'released';
  reserved_at: string;
}

export interface Institute {
  institute_id: string;
  institute_name: string;
  address: string;
  phone: string;
  contact_person: string;
  institute_status: 'active' | 'inactive';
}

export interface Doctor {
  doctor_id: string;
  full_name: string;
  phone: string;
  email: string;
  specialty: string;
  doctor_status: 'active' | 'inactive';
}

export interface InstituteDoctor {
  relationship_id: string;
  institute_id: string;
  doctor_id: string;
  active_from: string;
  active_to: string;
  relationship_status: 'active' | 'inactive';
}

export interface ClassSession {
  session_id: string;
  class_id: string;
  session_number: number;
  session_title: string;
  start_at: string;
  end_at: string;
  institute_id: string;
  location: string;
  session_status: 'scheduled' | 'completed' | 'cancelled';
}

export interface SessionStaffAssignment {
  assignment_id: string;
  session_id: string;
  staff_type: 'doctor' | 'lecturer';
  staff_id: string;
  assignment_role: 'main' | 'assistant';
  assignment_status: 'confirmed' | 'pending';
  assigned_by: string;
}

export interface HealthCoach {
  coach_id: string;
  employee_id: string;
  full_name: string;
  phone: string;
  coach_level: 'junior' | 'senior' | 'expert';
  coach_status: 'active' | 'inactive';
}

export interface CoachAssignment {
  assignment_id: string;
  coach_id: string;
  class_id: string;
  student_id?: string;
  manager_uid: string;
  start_date: string;
  end_date: string;
  assignment_status: 'active' | 'completed';
}

export interface Payment {
  payment_id: string;
  order_id: string;
  installment_id?: string;
  amount: number;
  currency: string;
  payment_method: 'bank_transfer' | 'cash' | 'pos';
  payment_status: 'pending' | 'confirmed' | 'failed' | 'refunded';
  received_at: string;
  reference_number: string;
  received_by: string;
  provider_name: string;
  provider_transaction_id?: string;
}

export interface DebtInstallment {
  installment_id: string;
  order_id: string;
  customer_id: string;
  amount_due: number;
  amount_paid: number;
  due_date: string;
  installment_status: 'unpaid' | 'partial' | 'paid' | 'overdue';
  collector_uid: string;
  last_contacted_at?: string;
  next_contact_at?: string;
}

export interface Attendance {
  attendance_id: string;
  class_id: string;
  session_id: string;
  enrollment_id: string;
  student_code: string;
  attendance_status: 'present' | 'absent' | 'late' | 'excused';
  marked_by: string;
  marked_at: string;
  notes: string;
}

export interface Exam {
  exam_id: string;
  class_id: string;
  course_id?: string;
  exam_name: string;
  exam_type: 'assessment' | 'certificate_exam' | 'diploma_exam';
  max_score: number;
  pass_score: number;
  exam_date: string;
  exam_status: 'planned' | 'completed';
  created_by: string;
}

export interface ExamResult {
  result_id: string;
  exam_id: string;
  class_id: string;
  enrollment_id: string;
  score: number;
  max_score: number;
  result_status: 'passed' | 'failed' | 'pending';
  certificate_eligible: boolean;
  diploma_eligible: boolean;
  graded_by: string;
  graded_at: string;
  notes: string;
}

export interface Credential {
  credential_id: string;
  student_id: string;
  enrollment_id: string;
  class_id: string;
  credential_type: 'certificate' | 'diploma';
  serial_number: string;
  issued_at: string;
  issued_by: string;
  credential_status: 'pending' | 'issued' | 'revoked';
  certificate_file_url?: string;
  verification_url?: string;
}

export interface Shipment {
  shipment_id: string;
  credential_id: string;
  student_id: string;
  recipient_name: string;
  recipient_phone: string;
  delivery_address: string;
  carrier_provider: string;
  external_shipment_id?: string;
  tracking_code?: string;
  shipment_status: 'preparing' | 'shipped' | 'delivering' | 'delivered' | 'returned';
  shipped_at?: string;
  delivered_at?: string;
  notes: string;
}

export interface AuditLog {
  log_id: string;
  actor_uid: string;
  actor_role: UserRole;
  action: 'create' | 'update' | 'delete' | 'approve' | 'assign' | 'grade';
  collection_name: string;
  document_id: string;
  before_data?: any;
  after_data?: any;
  changed_fields?: string[];
  reason: string;
  source: string;
  created_at: string;
}

export interface SyncLog {
  sync_id: string;
  direction: 'firestore_to_sheets' | 'sheets_to_firestore';
  collection_name: string;
  record_id: string;
  spreadsheet_id: string;
  sheet_name: string;
  request_id: string;
  sync_status: 'pending' | 'completed' | 'failed' | 'conflict';
  error_message?: string;
  started_at: string;
  completed_at?: string;
}

export interface ReportExport {
  export_id: string;
  report_type: string;
  filters: any;
  requested_by: string;
  requested_at: string;
  export_status: 'completed' | 'failed';
  spreadsheet_id: string;
  spreadsheet_url: string;
  row_count: number;
  completed_at: string;
}

export interface AppSettings {
  setting_id: string;
  company_name: string;
  currency: string;
  timezone: string;
  default_class_capacity: number;
  min_student_code: number;
  max_student_code: number;
  spreadsheet_id: string;
  integration_status: 'connected' | 'disconnected' | 'testing';
  gas_web_app_url: string;
}
