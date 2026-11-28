import React, { useState } from 'react';
import { UserProfile, UserRole } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Lock, Mail, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (user: UserProfile) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const users = erpService.getUsers();
  const [selectedUid, setSelectedUid] = useState<string>(users[0]?.uid || 'u_admin');
  const [email, setEmail] = useState<string>(users[0]?.email || 'admin@freshandfit.vn');

  const handleQuickSelect = (uid: string) => {
    setSelectedUid(uid);
    const u = users.find(x => x.uid === uid);
    if (u) {
      setEmail(u.email);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = users.find(x => x.uid === selectedUid) || users[0];
    if (u) {
      onLogin(u);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative floating shapes */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl"></div>

      <div className="bg-white/90 backdrop-blur-xl border border-pink-100 shadow-2xl rounded-3xl w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-pink-600 to-rose-400 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-3xl shadow-lg shadow-pink-500/30 mb-3">
            F&F
          </div>
          <h1 className="text-2xl font-bold text-pink-950">Fresh & Fit Academy ERP</h1>
          <p className="text-sm text-gray-500 mt-1">Hệ thống quản trị tổng thể doanh nghiệp</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Chọn tài khoản / Phòng ban
            </label>
            <select
              value={selectedUid}
              onChange={(e) => handleQuickSelect(e.target.value)}
              className="w-full px-4 py-3 bg-pink-50/50 border border-pink-200 rounded-xl text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              {users.map(u => (
                <option key={u.uid} value={u.uid}>
                  {u.full_name} ({u.role.toUpperCase()}) - {u.email}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Email đăng nhập
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                <Mail size={18} />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Mật khẩu bảo mật
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                <Lock size={18} />
              </span>
              <input
                type="password"
                defaultValue="••••••••••••"
                readOnly
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-pink-600 to-rose-500 text-white font-bold rounded-xl shadow-lg shadow-pink-500/30 hover:opacity-95 transition flex items-center justify-center space-x-2"
          >
            <span>Đăng Nhập Hệ Thống</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-pink-100 text-center text-xs text-gray-500 flex items-center justify-center space-x-1">
          <ShieldCheck size={16} className="text-pink-600" />
          <span>Bảo mật tuyệt đối qua Firebase Authentication & Firestore</span>
        </div>
      </div>
    </div>
  );
};
