import React, { useState } from 'react';
import { AppSettings } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { sheetsService } from '../../services/sheetsService';
import { Settings, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(erpService.getAppSettings());
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    erpService.saveAppSettings(settings);
    alert('Đã lưu cấu hình hệ thống thành công!');
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await sheetsService.testConnection(settings.gas_web_app_url);
    setTesting(false);
    setTestResult(res);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-extrabold text-pink-950">Cài Đặt Hệ Thống & Tích Hợp Google Apps Script</h2>
        <p className="text-xs text-gray-500 mt-1">Cấu hình kết nối Google Sheets Web App và tham số vận hành</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tên Công Ty</label>
            <input
              type="text"
              value={settings.company_name}
              onChange={e => setSettings({...settings, company_name: e.target.value})}
              className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Google Spreadsheet ID</label>
            <input
              type="text"
              value={settings.spreadsheet_id}
              onChange={e => setSettings({...settings, spreadsheet_id: e.target.value})}
              className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Google Apps Script Web App URL</label>
            <input
              type="url"
              value={settings.gas_web_app_url}
              onChange={e => setSettings({...settings, gas_web_app_url: e.target.value})}
              className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm font-mono"
              placeholder="https://script.google.com/macros/s/.../exec"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-pink-100">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testing}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md transition flex items-center space-x-2"
            >
              <RefreshCw size={16} className={testing ? 'animate-spin' : ''} />
              <span>Kiểm Tra Kết Nối Apps Script</span>
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md transition"
            >
              Lưu Cài Đặt
            </button>
          </div>
        </form>

        {testResult && (
          <div className={`p-4 rounded-xl text-sm font-semibold flex items-center space-x-2 ${
            testResult.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}>
            <CheckCircle2 size={18} />
            <span>{testResult.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};
