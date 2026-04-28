import React from 'react';
import { CheckCircle, Clock, AlertTriangle, Database, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const dataChart = [
  { time: '00h', requests: 10 },
  { time: '04h', requests: 5 },
  { time: '08h', requests: 82 },
  { time: '12h', requests: 120 },
  { time: '16h', requests: 150 },
  { time: '20h', requests: 95 },
];

const logs = [
  { id: 1, action: 'Sales_Danh đăng nhập', time: '10 giây trước', meta: 'IP: 192.168.1.1', status: 'success' },
  { id: 2, action: 'AI tạo lịch trình #REQ-992', time: '2 phút trước', meta: 'Thành công', status: 'success' },
  { id: 3, action: 'Cảnh báo: Sai mật khẩu', time: '15 phút trước', meta: 'User: unknown', status: 'danger' },
];

const AdminDashboard = () => {
  return (
    <div className="page-content" style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="page-header" style={{ padding: 0, border: 'none', marginBottom: 24 }}>
        <div>
          <h1 className="page-title">Quản trị Hệ thống</h1>
          <p className="page-subtitle">Giám sát tài nguyên và hiệu suất AI</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, color: 'var(--success)' }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' }} />
          SYSTEM HEALTHY
        </div>
      </div>

      <div className="stat-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-card-label" style={{ textTransform: 'uppercase' }}>TỔNG SỐ USER</div>
          <div className="stat-card-value" style={{ marginBottom: 8 }}>24</div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>12 Sales • 8 Đ.Hành • 4 Quản lý</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label" style={{ textTransform: 'uppercase' }}>LỊCH TRÌNH ĐÃ TẠO</div>
          <div className="stat-card-value" style={{ marginBottom: 8 }}>1,402</div>
          <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 500 }}>+124 trong tháng này</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label" style={{ textTransform: 'uppercase' }}>ĐỘ TRỄ AI (AVG)</div>
          <div className="stat-card-value" style={{ marginBottom: 8 }}>1.2s</div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Model: Gemini 1.5 Pro</div>
        </div>
        <div className="stat-card" style={{ borderColor: '#f85149' }}>
          <div className="stat-card-label" style={{ textTransform: 'uppercase' }}>CHI PHÍ API</div>
          <div className="stat-card-value" style={{ marginBottom: 8 }}>$142.5</div>
          <div style={{ fontSize: 11, color: '#f85149', fontWeight: 500 }}>Tăng 5% so với chu kỳ trước</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
        <div className="chart-card">
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Tần suất yêu cầu AI (24h qua)</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataChart}>
                <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'var(--bg-card-hover)' }} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                <Bar dataKey="requests" fill="#f85149" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="recent-card" style={{ width: 360, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Nhật ký truy cập</h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {logs.map(log => (
              <div key={log.id} style={{ display: 'flex', gap: 12, padding: '12px', background: 'var(--bg-main)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <div style={{ marginTop: 2, color: log.status === 'success' ? '#3B82F6' : '#f85149' }}>
                  {log.status === 'success' ? <CheckCircle size={14} fill="currentColor" stroke="var(--bg-main)" /> : <AlertTriangle size={14} fill="currentColor" stroke="var(--bg-main)" />}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: log.status === 'danger' ? '#f85149' : 'var(--text-primary)', marginBottom: 2 }}>{log.action}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{log.time} • {log.meta}</div>
                </div>
              </div>
            ))}
          </div>
          <button style={{ width: '100%', padding: '12px', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-secondary)', fontWeight: 600, fontSize: 12, marginTop: 'auto', textTransform: 'uppercase', cursor: 'pointer' }}>
            Xem toàn bộ log
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(63,185,80,0.1)', color: '#3fb950', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={20} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Database</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Connected</div>
            </div>
          </div>
          <CheckCircle size={16} color="#3fb950" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(63,185,80,0.1)', color: '#3fb950', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={20} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>AI Engine</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Stable</div>
            </div>
          </div>
          <CheckCircle size={16} color="#3fb950" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(210,153,34,0.1)', color: '#d29922', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={20} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Backup Node</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Standby</div>
            </div>
          </div>
          <Clock size={16} color="#d29922" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
