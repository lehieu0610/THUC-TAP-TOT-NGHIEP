import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, CalendarDays, FileText, Clock, CheckCircle2, TrendingUp, User } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { month: 'Tháng 1', value: 34 },
  { month: 'Tháng 2', value: 42 },
  { month: 'Tháng 3', value: 38 },
  { month: 'Tháng 4', value: 52 },
  { month: 'Tháng 5', value: 48 },
  { month: 'Tháng 6', value: 62 },
];

const recentRequests = [
  { name: 'Nguyễn Văn A', tour: 'Tour Nhật Bản - 5 ngày', time: '2 giờ trước' },
  { name: 'Trần Thị B',   tour: 'Tour Pháp - 10 ngày',    time: '5 giờ trước' },
  { name: 'Lê Văn C',     tour: 'Tour Hàn Quốc - 4 ngày', time: 'Hôm qua' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#1c2333', border: '1px solid #21262d', borderRadius: 6, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ color: '#7d8590', marginBottom: 2 }}>{label}</div>
        <div style={{ color: '#3B82F6', fontWeight: 600 }}>{payload[0].value} yêu cầu</div>
      </div>
    );
  }
  return null;
};

const Overview = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Chào buổi sáng, Hiếu!</h1>
          <p className="page-subtitle">Hôm nay bạn có 3 yêu cầu mới cần xử lý.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn-secondary" style={{ padding: '8px 10px' }}>
            <CalendarDays size={18} />
          </button>
          <button className="btn-primary" onClick={() => navigate('/requests/create')}>
            <Plus size={16} /> Tạo yêu cầu
          </button>
        </div>
      </div>

      <div className="page-body">
        {/* Stat Cards */}
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-card-trend badge-green" style={{ position: 'absolute', top: 14, right: 14, fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5, background: 'rgba(63,185,80,0.12)', color: '#3fb950' }}>+12%</div>
            <div className="stat-card-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6' }}>
              <FileText size={18} />
            </div>
            <div className="stat-card-label">Yêu cầu mới</div>
            <div className="stat-card-value">24</div>
          </div>
          <div className="stat-card">
            <div style={{ position: 'absolute', top: 14, right: 14, fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5, background: 'rgba(125,133,144,0.12)', color: '#7d8590' }}>Ổn định</div>
            <div className="stat-card-icon" style={{ background: 'rgba(210,153,34,0.1)', color: '#d29922' }}>
              <Clock size={18} />
            </div>
            <div className="stat-card-label">Đang xử lý</div>
            <div className="stat-card-value">08</div>
          </div>
          <div className="stat-card">
            <div style={{ position: 'absolute', top: 14, right: 14, fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5, background: 'rgba(63,185,80,0.12)', color: '#3fb950' }}>+5%</div>
            <div className="stat-card-icon" style={{ background: 'rgba(63,185,80,0.1)', color: '#3fb950' }}>
              <CheckCircle2 size={18} />
            </div>
            <div className="stat-card-label">Hoàn thành</div>
            <div className="stat-card-value">156</div>
          </div>
          <div className="stat-card">
            <div style={{ position: 'absolute', top: 14, right: 14, fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 5, background: 'rgba(248,81,73,0.12)', color: '#f85149' }}>-2%</div>
            <div className="stat-card-icon" style={{ background: 'rgba(124,58,237,0.1)', color: '#7c3aed' }}>
              <TrendingUp size={18} />
            </div>
            <div className="stat-card-label">Tỷ lệ chốt</div>
            <div className="stat-card-value">68%</div>
          </div>
        </div>

        {/* Chart + Recent */}
        <div style={{ display: 'flex', gap: 16, height: 380 }}>
          <div className="chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Hiệu suất yêu cầu theo tháng</div>
              <button className="btn-secondary" style={{ padding: '5px 10px', fontSize: 12 }}>Năm 2026</button>
            </div>
            <div style={{ flex: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2.5}
                    dot={{ fill: '#3B82F6', r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: '#3B82F6', stroke: '#fff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="recent-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Yêu cầu gần đây</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
              {recentRequests.map((r, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '12px 0',
                  borderBottom: i < recentRequests.length - 1 ? '1px solid var(--border-color)' : 'none'
                }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7d8590', flexShrink: 0 }}>
                    <User size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 2 }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{r.tour}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', flexShrink: 0 }}>{r.time}</div>
                </div>
              ))}
            </div>
            <button
              className="btn-secondary"
              style={{ width: '100%', marginTop: 12, justifyContent: 'center', color: '#3B82F6' }}
              onClick={() => navigate('/requests')}
            >
              Xem tất cả yêu cầu
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
