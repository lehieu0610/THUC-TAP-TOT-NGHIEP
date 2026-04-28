import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { CalendarDays, Printer, SlidersHorizontal, ArrowUpRight } from 'lucide-react';

const costData = [
  { name: 'Land Tour',  value: 4100, color: '#10b981' },
  { name: 'Vé Máy Bay', value: 2800, color: '#3b82f6' },
  { name: 'Visa',       value: 620,  color: '#f59e0b' },
  { name: 'Bảo Hiểm',  value: 480,  color: '#7c3aed' },
  { name: 'Marketing',  value: 380,  color: '#f85149' },
];

const profitPieData = [
  { name: 'Châu Âu', value: 45 },
  { name: 'Châu Á',  value: 30 },
  { name: 'Nội địa', value: 25 },
];
const PIE_COLORS = ['#10b981', '#6366f1', '#f59e0b'];

const tours = [
  { name: 'Tour Pháp – Thụy Sĩ – Ý 10N9Đ', revenue: 2125000000, cost: 1650000000, gross: 475000000, margin: 22.3, sales: 'Nguyễn Danh' },
  { name: 'Tour Nhật Bản Cung đường Vàng 7N6Đ', revenue: 1850000000, cost: 1380000000, gross: 470000000, margin: 25.4, sales: 'Lê Hiếu' },
  { name: 'Tour Hàn Quốc Mùa Hè 5N4Đ', revenue: 920000000, cost: 680000000, gross: 240000000, margin: 26.1, sales: 'Công Hiếu' },
];

const fmt = (n) => n.toLocaleString('vi-VN') + ' đ';

const FinancialAnalysis = () => {
  return (
    <div className="form-page">
      <div className="form-topbar">
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>Phân tích Tài chính Chi tiết</h1>
          <div style={{ fontSize: 12, color: '#7d8590', marginTop: 2 }}>Dữ liệu tính đến: Tháng 04/2026</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary"><CalendarDays size={15} /> Quý 1 - 2026</button>
          <button className="btn-primary" style={{ background: '#6366f1' }}><Printer size={15} /> In báo cáo</button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* 3 KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          <div style={{ background: '#161b27', border: '1px solid #3b82f6', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#3b82f6', marginBottom: 8 }}>TỔNG DOANH THU (GROSS REVENUE)</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>12,450.0M</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#3fb950', marginTop: 6 }}>
              <ArrowUpRight size={14} /> +12.5% so với tháng trước
            </div>
          </div>
          <div style={{ background: '#161b27', border: '1px solid #f85149', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#f85149', marginBottom: 8 }}>TỔNG CHI PHÍ (TOTAL COGS)</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>9,120.5M</div>
            <div style={{ fontSize: 12, color: '#f85149', marginTop: 6 }}>↑ Tăng do giá vé máy bay mùa cao điểm</div>
          </div>
          <div style={{ background: '#161b27', border: '1px solid #10b981', borderRadius: 10, padding: '18px 20px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#10b981', marginBottom: 8 }}>LỢI NHUẬN RÒNG (NET PROFIT)</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#3fb950' }}>3,329.5M</div>
            <div style={{ fontSize: 12, color: '#7d8590', marginTop: 6 }}>Tỷ suất lợi nhuận: 26.7%</div>
          </div>
        </div>

        {/* Charts */}
        <div style={{ display: 'flex', gap: 16, height: 280 }}>
          <div className="chart-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Cơ cấu Chi phí (Cost Structure)</div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={costData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }} barSize={44}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#7d8590', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#7d8590', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {costData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="chart-card" style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Lợi nhuận theo Thị trường</div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <PieChart width={180} height={180}>
                <Pie data={profitPieData} cx={85} cy={85} outerRadius={80} dataKey="value" paddingAngle={4} strokeWidth={0}>
                  {profitPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
              </PieChart>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {profitPieData.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[i] }} />
                    <span style={{ color: '#7d8590' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: 600 }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #21262d' }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>Chi tiết tài chính theo Tour</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-icon"><SlidersHorizontal size={14} /></button>
              <button className="btn-icon"><ArrowUpRight size={14} /></button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>TÊN TOUR</th>
                <th>DOANH THU</th>
                <th>CHI PHÍ GỐC</th>
                <th>LỢI NHUẬN GỘP</th>
                <th>TỶ SUẤT %</th>
                <th>PHỤ TRÁCH</th>
              </tr>
            </thead>
            <tbody>
              {tours.map((t, i) => (
                <tr key={i}>
                  <td className="td-primary">{t.name}</td>
                  <td style={{ color: '#e6edf3' }}>{fmt(t.revenue)}</td>
                  <td style={{ color: '#f85149' }}>{fmt(t.cost)}</td>
                  <td style={{ color: '#3fb950', fontWeight: 600 }}>{fmt(t.gross)}</td>
                  <td><span style={{ color: '#6366f1', fontWeight: 600 }}>{t.margin}%</span></td>
                  <td style={{ color: '#7d8590' }}>{t.sales}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinancialAnalysis;
