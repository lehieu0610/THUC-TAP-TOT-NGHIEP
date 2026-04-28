import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const pieData = [
  { name: 'GPT-4o', value: 55, color: '#3B82F6' },
  { name: 'Gemini Pro', value: 30, color: '#3fb950' },
  { name: 'Claude 3.5', value: 15, color: '#d29922' },
];

const lineData = [
  { time: '00:00', requests: 5 },
  { time: '04:00', requests: 2 },
  { time: '08:00', requests: 45 },
  { time: '12:00', requests: 80 },
  { time: '16:00', requests: 120 },
  { time: '20:00', requests: 65 },
];

const tableData = [
  { model: 'GPT-4o (Omni)', reqs: '1,204', inTokens: '1.2M', outTokens: '0.8M', cost: '$92.40' },
  { model: 'Gemini 1.5 Pro', reqs: '420', inTokens: '0.4M', outTokens: '0.3M', cost: '$38.10' },
];

const AdminAILogs = () => {
  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ padding: '24px 28px' }}>
        <div>
          <h1 className="page-title">Giám sát Hiệu suất & Chi phí</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(63,185,80,0.1)', border: '1px solid rgba(63,185,80,0.2)', padding: '6px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, color: '#3fb950', letterSpacing: '0.5px' }}>
          API STATUS: HEALTHY
        </div>
      </div>

      <div className="page-body" style={{ padding: '24px 28px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 24 }}>
          <div className="card" style={{ padding: '24px', border: '1px solid #3B82F6', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 4, background: '#3B82F6' }} />
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>TỔNG TOKEN ĐÃ DÙNG</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1 }}>2.4M</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>≈ $142.50 USD</div>
          </div>
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>ĐỘ TRỄ TRUNG BÌNH</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1 }}>840ms</div>
            <div style={{ fontSize: 12, color: '#3fb950' }}>Giảm 12% so với tuần trước</div>
          </div>
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>TỶ LỆ LỖI AI</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#f85149', marginBottom: 8, lineHeight: 1 }}>0.02%</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Chủ yếu do Content Filter</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, marginBottom: 24 }}>
          <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 24 }}>CHI PHÍ API THEO MODEL</h2>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 220, height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ flex: 1, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {pieData.map(item => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                    <div style={{ width: 24, height: 8, borderRadius: 4, background: item.color }} />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 24 }}>LƯU LƯỢNG YÊU CẦU (REQUEST/GIỜ)</h2>
            <div style={{ flex: 1, minHeight: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <XAxis dataKey="time" stroke="var(--border-color)" tick={{fill: 'var(--text-secondary)', fontSize: 11}} tickLine={false} />
                  <YAxis stroke="var(--border-color)" tick={{fill: 'var(--text-secondary)', fontSize: 11}} tickLine={false} axisLine={false} />
                  <RechartsTooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }} />
                  <Line type="monotone" dataKey="requests" stroke="#3B82F6" strokeWidth={3} dot={{r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: 'var(--bg-card)'}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ padding: '16px 24px' }}>MODEL NAME</th>
                <th style={{ padding: '16px 24px' }}>REQUESTS</th>
                <th style={{ padding: '16px 24px' }}>INPUT TOKENS</th>
                <th style={{ padding: '16px 24px' }}>OUTPUT TOKENS</th>
                <th style={{ padding: '16px 24px', textAlign: 'right' }}>COST (EST)</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ padding: '16px 24px', fontWeight: 600, color: 'var(--text-primary)' }}>{row.model}</td>
                  <td style={{ padding: '16px 24px' }}>{row.reqs}</td>
                  <td style={{ padding: '16px 24px' }}>{row.inTokens}</td>
                  <td style={{ padding: '16px 24px' }}>{row.outTokens}</td>
                  <td style={{ padding: '16px 24px', textAlign: 'right', fontWeight: 600, color: 'var(--text-primary)' }}>{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAILogs;
