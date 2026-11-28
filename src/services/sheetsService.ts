// Google Apps Script Web App & Google Sheets Integration Simulator
import { erpService } from './erpService';

export interface SyncResult {
  success: boolean;
  message: string;
  spreadsheet_id?: string;
  spreadsheet_url?: string;
  row_count?: number;
  error_message?: string;
}

export const sheetsService = {
  testConnection: async (webAppUrl: string): Promise<SyncResult> => {
    // Simulate ping to Google Apps Script Web App
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (!webAppUrl || !webAppUrl.startsWith('https://script.google.com')) {
      return {
        success: false,
        message: 'Địa chỉ Web App URL không hợp lệ. Phải bắt đầu bằng https://script.google.com/macros/s/...',
        error_message: 'INVALID_WEB_APP_URL'
      };
    }

    erpService.logSync({
      sync_id: 'sync_' + Date.now(),
      direction: 'firestore_to_sheets',
      collection_name: 'system',
      record_id: 'ping',
      spreadsheet_id: 'FRESH_FIT_ERP_DATA',
      sheet_name: 'TrangThai',
      request_id: 'req_' + Date.now(),
      sync_status: 'completed',
      started_at: new Date().toISOString(),
      completed_at: new Date().toISOString()
    });

    return {
      success: true,
      message: 'Kết nối thành công tới Google Apps Script Web App và Google Sheets FRESH_FIT_ERP_DATA!',
      spreadsheet_id: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
      spreadsheet_url: 'https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit'
    };
  },

  exportReportToSheets: async (reportType: string, filters: any): Promise<SyncResult> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const settings = erpService.getAppSettings();

    let rowCount = 50;
    if (reportType === 'customers') rowCount = erpService.getCustomers().length;
    if (reportType === 'students') rowCount = erpService.getStudents().length;
    if (reportType === 'revenue') rowCount = erpService.getOrders().length;
    if (reportType === 'debt') rowCount = erpService.getDebtInstallments().length;

    const exportRecord = {
      export_id: 'exp_' + Date.now(),
      report_type: reportType,
      filters: filters || {},
      requested_by: 'current_user',
      requested_at: new Date().toISOString(),
      export_status: 'completed' as const,
      spreadsheet_id: settings.spreadsheet_id || '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
      spreadsheet_url: `https://docs.google.com/spreadsheets/d/${settings.spreadsheet_id || '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'}/export?format=xlsx`,
      row_count: rowCount,
      completed_at: new Date().toISOString()
    };

    erpService.saveReportExport(exportRecord);

    erpService.logSync({
      sync_id: 'sync_' + Date.now(),
      direction: 'firestore_to_sheets',
      collection_name: reportType,
      record_id: 'export_all',
      spreadsheet_id: exportRecord.spreadsheet_id,
      sheet_name: reportType.toUpperCase(),
      request_id: 'req_' + Date.now(),
      sync_status: 'completed',
      started_at: new Date().toISOString(),
      completed_at: new Date().toISOString()
    });

    return {
      success: true,
      message: `Đã xuất thành công ${rowCount} bản ghi báo cáo sang Google Sheets và định dạng Excel (.xlsx)!`,
      spreadsheet_id: exportRecord.spreadsheet_id,
      spreadsheet_url: exportRecord.spreadsheet_url,
      row_count: rowCount
    };
  }
};
