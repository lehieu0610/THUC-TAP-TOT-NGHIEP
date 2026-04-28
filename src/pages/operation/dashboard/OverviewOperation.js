import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell
} from 'recharts';
import { Database, Cpu } from 'lucide-react';

const barData = [
  { day: 'T2', done: 13, fix: 3 },
  { day: 'T3', done: 20, fix: 5 },
  { day: 'T4', done: 14, fix: 2 },
  { day: 'T5', done: 24, fix: 5 },
  { day: 'T6', done: 24, fix: 3 },
  { day: 'T7', done: 10, fix: 5 },
  { day: 'CN', done: 5,  fix: 2 },
];

const pieData = [
  { name: 'AI Tạo tự động', value: 82 },
  { name: 'Điều hành sửa tay', value: 18 },
];
const PIE_COLORS = ['#7c3aed', '#10B981'];

const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#1c2333', border: '1px solid #21262d', borderRadius: 6, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ color: '#7d8590', marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, marginBottom: 2 }}>{p.name}: <strong>{p.value}</strong></div>
        ))}
      </div>
    );
  }
  return null;
};

const OverviewOperation = () => {
  const today = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Điều Hành</h1>
          <p className="page-subtitle">{today}</p>
        </div>
      </div>

      <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto', flex: 1, minHeight: 0 }}>
        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {/* Card 1 */}
          <div className="stat-card" style={{ borderColor: '#21262d' }}>
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(125,133,144,0.15)', color: '#7d8590', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 5 }}>Hôm nay</div>
            <div className="stat-card-icon" style={{ background: 'rgba(0,210,180,0.1)', color: '#00d2b4' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            </div>
            <div style={{ fontSize: 13, color: '#7d8590' }}>Yêu cầu cần xử lý</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>12</div>
            <div style={{ fontSize: 12, color: '#00d2b4', marginTop: 4 }}>↑ 3 gấp</div>
          </div>

          {/* Card 2 */}
          <div className="stat-card" style={{ borderColor: '#21262d' }}>
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(63,185,80,0.12)', color: '#3fb950', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 5 }}>+15% tuần</div>
            <div className="stat-card-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div style={{ fontSize: 13, color: '#7d8590' }}>Đã hoàn thiện</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>45</div>
          </div>

          {/* Card 3 – purple border */}
          <div className="stat-card" style={{ borderColor: '#7c3aed', borderWidth: 1 }}>
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(125,133,144,0.1)', color: '#7d8590', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 5 }}>giữ nguyên gốc</div>
            <div className="stat-card-icon" style={{ background: 'rgba(124,58,237,0.15)', color: '#a78bfa' }}>
              <Cpu size={18} />
            </div>
            <div style={{ fontSize: 13, color: '#7d8590' }}>Tỷ lệ sử dụng AI Option</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>82%</div>
          </div>

          {/* Card 4 */}
          <div className="stat-card" style={{ borderColor: '#21262d' }}>
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(248,81,73,0.1)', color: '#f85149', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 5 }}>-12 phút</div>
            <div className="stat-card-icon" style={{ background: 'rgba(210,153,34,0.12)', color: '#d29922' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </div>
            <div style={{ fontSize: 13, color: '#7d8590' }}>Thời gian xử lý trung bình</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>18 <span style={{ fontSize: 14, fontWeight: 400, color: '#7d8590' }}>phút/tour</span></div>
          </div>
        </div>

        {/* Charts Row */}
        <div style={{ display: 'flex', gap: 16, minHeight: 320 }}>
          {/* Bar Chart */}
          <div className="chart-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Hiệu suất tạo Lịch trình (7 ngày qua)</span>
              <button className="btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }}>Tuần này</button>
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} barSize={18} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                    formatter={(value) => <span style={{ color: '#7d8590' }}>{value}</span>}
                  />
                  <Bar dataKey="done" name="Hoàn thành" fill="#00d2b4" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="fix" name="Khách yêu cầu sửa" fill="#f85149" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right column */}
          <div style={{ width: 300, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Donut chart */}
            <div className="chart-card" style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Nguồn dữ liệu Lịch trình</div>
              <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0' }}>
                <div style={{ position: 'relative', width: 140, height: 140 }}>
                  <PieChart width={140} height={140}>
                    <Pie data={pieData} cx={65} cy={65} innerRadius={44} outerRadius={64} dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
                      {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                  </PieChart>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>82%</div>
                    <div style={{ fontSize: 10, color: '#7d8590' }}>bởi AI</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
                {pieData.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[i], flexShrink: 0 }} />
                      <span style={{ color: '#7d8590' }}>{item.name}</span>
                    </div>
                    <span style={{ fontWeight: 600, color: PIE_COLORS[i] }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="chart-card" style={{ padding: '16px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 12 }}>HÀNH ĐỘNG NHANH</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn-secondary" style={{ justifyContent: 'space-between', padding: '10px 14px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Database size={15} /> Đồng bộ Data Master</span>
                  <span style={{ color: '#7d8590' }}>›</span>
                </button>
                <button className="btn-secondary" style={{ justifyContent: 'space-between', padding: '10px 14px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Cpu size={15} /> Tinh chỉnh Model AI</span>
                  <span style={{ color: '#7d8590' }}>›</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverviewOperation;
