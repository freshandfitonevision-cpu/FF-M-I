import React, { useState } from 'react';
import { BarChart3, FileSpreadsheet, Download, CheckCircle2 } from 'lucide-react';
import { sheetsService } from '../../services/sheetsService';
import { erpService } from '../../services/erpService';

export const ReportsView: React.FC = () => {
  const [exporting, setExporting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const orders = erpService.getOrders();
  const payments = erpService.getPayments();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);
  const totalPaid = payments.filter(p => p.payment_status === 'confirmed').reduce((sum, p) => sum + p.amount, 0);
  const totalDebt = orders.reduce((sum, o) => sum + o.outstanding_amount, 0);

  const handleExport = async (reportType: string) => {
    setExporting(true);
    setSuccessMsg('');
    const res = await sheetsService.exportReportToSheets(reportType, { date: '2026-11' });
    setExporting(false);
    if (res.success) {
      setSuccessMsg(res.message);
    } else {
      alert(res.message);
    }
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Báo Cáo Doanh Thu Tổng Thể & Xuất Excel</h2>
        <p className="text-xs text-gray-500 mt-1">Phân tích doanh số đăng ký, tiền thực thu và xuất báo cáo sang Google Sheets / Excel</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-sm font-semibold flex items-center space-x-2">
          <CheckCircle2 size={18} className="text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Stats summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Tổng Doanh Thu Đăng Ký</p>
          <h3 className="text-2xl font-extrabold text-pink-950 mt-2">{formatCurrency(totalRevenue)}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Tiền Thực Thu</p>
          <h3 className="text-2xl font-extrabold text-emerald-700 mt-2">{formatCurrency(totalPaid)}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Công Nợ Còn Lại</p>
          <h3 className="text-2xl font-extrabold text-rose-600 mt-2">{formatCurrency(totalDebt)}</h3>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm space-y-4">
        <h3 className="font-bold text-pink-950 text-base">Xuất Báo Cáo Sang Google Sheets & Excel (.xlsx)</h3>
        <p className="text-xs text-gray-500">Tích hợp tự động qua Google Apps Script Web App</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <button
            onClick={() => handleExport('revenue')}
            disabled={exporting}
            className="px-4 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet size={16} />
            <span>Xuất Doanh Thu Tổng</span>
          </button>
          <button
            onClick={() => handleExport('customers')}
            disabled={exporting}
            className="px-4 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet size={16} />
            <span>Xuất Danh Sách Khách Hàng</span>
          </button>
          <button
            onClick={() => handleExport('students')}
            disabled={exporting}
            className="px-4 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet size={16} />
            <span>Xuất Danh Sách Học Viên</span>
          </button>
          <button
            onClick={() => handleExport('debt')}
            disabled={exporting}
            className="px-4 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet size={16} />
            <span>Xuất Báo Cáo Công Nợ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
