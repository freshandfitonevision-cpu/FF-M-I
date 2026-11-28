import React, { useState } from 'react';
import { Shipment } from '../../types/erp';
import { erpService } from '../../services/erpService';
import { Truck, Plus, MapPin } from 'lucide-react';

export const ShipmentsView: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>(erpService.getShipments());
  const students = erpService.getStudents();
  const credentials = erpService.getCredentials();

  const [showModal, setShowModal] = useState(false);
  const [credentialId, setCredentialId] = useState(credentials[0]?.credential_id || '');
  const [address, setAddress] = useState('123 Cầu Giấy, Hà Nội');
  const [trackingCode, setTrackingCode] = useState('GHN' + Math.floor(100000 + Math.random() * 900000));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cred = credentials.find(c => c.credential_id === credentialId);
    if (!cred) return;
    const st = students.find(s => s.student_id === cred.student_id);

    const newShip: Shipment = {
      shipment_id: 'ship_' + Date.now(),
      credential_id: credentialId,
      student_id: cred.student_id,
      recipient_name: st?.full_name || 'Học viên',
      recipient_phone: st?.phone || '0900000000',
      delivery_address: address,
      carrier_provider: 'GHN / GHTK',
      tracking_code: trackingCode,
      shipment_status: 'shipped',
      shipped_at: new Date().toISOString(),
      notes: 'Đã gửi vận chuyển giấy chứng nhận'
    };

    erpService.saveShipment(newShip);
    setShipments(erpService.getShipments());
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-pink-950">Vận Chuyển Giấy Tờ Về Cho Học Viên</h2>
          <p className="text-xs text-gray-500 mt-1">Quản lý vận chuyển giấy chứng nhận và chứng chỉ theo địa chỉ học viên đã điền</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold text-sm shadow-md shadow-pink-500/20 flex items-center justify-center space-x-2 transition"
        >
          <Plus size={18} />
          <span>Tạo Vận Đơn Mới</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-pink-50/60 border-b border-pink-100 text-xs font-bold text-pink-900 uppercase">
                <th className="p-4">Mã Vận Đơn</th>
                <th className="p-4">Người Nhận</th>
                <th className="p-4">Địa Chỉ Giao Hàng</th>
                <th className="p-4">Đơn Vị VC</th>
                <th className="p-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-50 text-sm">
              {shipments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">Chưa có vận đơn nào được tạo.</td>
                </tr>
              ) : (
                shipments.map(s => (
                  <tr key={s.shipment_id} className="hover:bg-pink-50/30 transition">
                    <td className="p-4 font-bold text-pink-900">{s.tracking_code}</td>
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{s.recipient_name}</div>
                      <div className="text-xs text-gray-400">{s.recipient_phone}</div>
                    </td>
                    <td className="p-4 text-gray-600">{s.delivery_address}</td>
                    <td className="p-4 uppercase text-xs font-semibold">{s.carrier_provider}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                        Đang vận chuyển / Đã gửi
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100">
            <h3 className="text-lg font-bold text-pink-950 mb-4">Tạo Vận Đơn Vận Chuyển Giấy Tờ</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Chọn giấy tờ đã cấp</label>
                <select
                  value={credentialId}
                  onChange={e => setCredentialId(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                >
                  {credentials.map(c => {
                    const st = students.find(s => s.student_id === c.student_id);
                    return <option key={c.credential_id} value={c.credential_id}>{st?.full_name} - Số hiệu: {c.serial_number}</option>;
                  })}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Địa chỉ nhận giấy tờ</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mã vận đơn hãng VC</label>
                <input
                  type="text"
                  required
                  value={trackingCode}
                  onChange={e => setTrackingCode(e.target.value)}
                  className="w-full px-3 py-2 bg-pink-50/40 border border-pink-200 rounded-xl text-sm"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-pink-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md transition"
                >
                  Xác Nhận Gửi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
