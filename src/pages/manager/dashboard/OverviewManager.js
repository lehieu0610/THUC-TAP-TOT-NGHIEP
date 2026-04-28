import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { FileSpreadsheet, CalendarDays } from 'lucide-react';

const lineData = [
  { month: 'T1', value: 2.5 },
  { month: 'T2', value: 3.0 },
  { month: 'T3', value: 3.2 },
  { month: 'T4', value: 2.7 },
  { month: 'T5', value: 3.85 },
  { month: 'T6', value: 3.55 },
];

const marketData = [
  { name: 'Châu Âu', value: 45 },
  { name: 'Châu Á',  value: 30 },
  { name: 'Nội địa', value: 25 },
];
const MARKET_COLORS = ['#6366f1', '#f59e0b', '#10b981'];

const CustomLineTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 6, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ color: '#7d8590', marginBottom: 2 }}>{label}</div>
        <div style={{ color: '#6366f1', fontWeight: 600 }}>{payload[0].value}B</div>
      </div>
    );
  }
  return null;
};

const ProgressBar = ({ value, color }) => (
  <div style={{ height: 3, background: '#21262d', borderRadius: 2, marginTop: 10, overflow: 'hidden' }}>
    <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 2 }} />
  </div>
);

const OverviewManager = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Trung tâm Phân tích dữ liệu</h1>
          <p className="page-subtitle">Quản lý: Tiến Hoàng &nbsp;•&nbsp; Cập nhật: 5 phút trước</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary"><CalendarDays size={15} /> Tháng này</button>
          <button className="btn-primary" style={{ background: '#6366f1' }} onClick={() => navigate('/financial')}>
            <FileSpreadsheet size={15} /> Xuất Báo cáo (Excel)
          </button>
        </div>
      </div>

      <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto', flex: 1, minHeight: 0 }}>
        {/* 4 KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {/* Revenue */}
          <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 10, padding: '16px 18px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 8 }}>DOANH THU TOUR</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 700 }}>4.28B</span>
              <span style={{ fontSize: 12, color: '#3fb950', fontWeight: 600 }}>+8%</span>
            </div>
            <ProgressBar value={72} color="#6366f1" />
          </div>
          {/* Completions */}
          <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 10, padding: '16px 18px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 8 }}>YÊU CẦU HOÀN THÀNH</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 700 }}>156</span>
              <span style={{ fontSize: 12, color: '#3fb950', fontWeight: 600 }}>+12%</span>
            </div>
            <ProgressBar value={60} color="#6366f1" />
          </div>
          {/* Close rate */}
          <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 10, padding: '16px 18px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 8 }}>TỶ LỆ CHỐT SALES</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>38.5%</div>
            <ProgressBar value={38.5} color="#f59e0b" />
          </div>
          {/* CSAT */}
          <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 10, padding: '16px 18px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 8 }}>CSAT (ĐỘ HÀI LÒNG)</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>4.8<span style={{ fontSize: 14, color: '#7d8590', fontWeight: 400 }}>/5.0</span></div>
            <div style={{ display: 'flex', gap: 3, marginTop: 8 }}>
              {[1,2,3,4,5].map(s => (
                <span key={s} style={{ color: s <= 4 ? '#f59e0b' : '#f59e0b', fontSize: 14 }}>★</span>
              ))}
            </div>
          </div>
        </div>

        {/* Charts row */}
        <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, height: 320 }}>
          {/* Line Chart */}
          <div className="chart-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Biểu đồ Doanh thu &amp; Chi phí</div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[2.0, 4.8]} tick={{ fill: '#7d8590', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => v.toFixed(1)} />
                  <Tooltip content={<CustomLineTooltip />} />
                  <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5}
                    dot={{ fill: '#6366f1', r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
                    fill="url(#lineGrad)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut chart */}
          <div className="chart-card" style={{ width: 300, flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Thị trường mục tiêu</div>
            <div style={{ display: 'flex', justifyContent: 'center', flex: 1, alignItems: 'center' }}>
              <PieChart width={160} height={160}>
                <Pie data={marketData} cx={75} cy={75} innerRadius={48} outerRadius={70}
                  dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0} paddingAngle={3}>
                  {marketData.map((_, i) => <Cell key={i} fill={MARKET_COLORS[i]} />)}
                </Pie>
              </PieChart>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {marketData.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: MARKET_COLORS[i], flexShrink: 0 }} />
                    <span style={{ color: '#7d8590' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: 600 }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverviewManager;
