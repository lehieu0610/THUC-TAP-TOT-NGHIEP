import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CalendarDays } from 'lucide-react';

const tasks = [
  {
    id: '#REQ-202604-01',
    date: '15/05/2026',
    tourName: 'Pháp - Thụy Sĩ - Ý (10 Ngày)',
    details: 'Ngân sách: 85Tr • Khách: 25 • Tiêu chuẩn: 5 Sao',
    note: null,
    salesName: 'Lê Danh',
    salesInitials: 'LD',
    status: 'SẴN SÀNG CHO AI',
    statusClass: 'badge-purple',
    statusColor: '#7c3aed',
    statusBg: 'rgba(124,58,237,0.12)',
    action: 'create',
  },
  {
    id: '#REQ-202604-05',
    date: '20/06/2026',
    tourName: 'Hàn Quốc Mùa Hè (5 Ngày)',
    details: 'Ngân sách: 15Tr • Khách: 12 • Tiêu chuẩn: 3 Sao',
    note: null,
    salesName: 'Công Hiếu',
    salesInitials: 'CH',
    status: 'ĐANG CHỈNH SỬA',
    statusClass: 'badge-yellow',
    statusColor: '#d29922',
    statusBg: 'rgba(210,153,34,0.12)',
    action: 'open',
  },
  {
    id: '#REQ-202603-22',
    date: '10/05/2026',
    tourName: 'Nhật Bản Cung đường Vàng (7 Ngày)',
    details: null,
    note: '"Khách chê giá đắt, yêu cầu đổi KS Tokyo xuống 3 sao"',
    salesName: 'Lê Danh',
    salesInitials: 'LD',
    status: 'SALES BÁO SỬA (V2)',
    statusClass: 'badge-red',
    statusColor: '#f85149',
    statusBg: 'rgba(248,81,73,0.12)',
    action: 'edit',
  },
];

const FILTERS = [
  { key: 'new',     label: 'Việc mới (Sẵn sàng AI)', count: '02', color: '#7c3aed' },
  { key: 'editing', label: 'Đang lên nhập',            count: '03', color: '#d29922' },
  { key: 'fix',     label: 'Sales báo sửa',            count: '01', color: '#f85149' },
];

const WorkQueue = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('new');

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bảng công việc chờ xử lý</h1>
          <p className="page-subtitle">Tiếp nhận yêu cầu từ bộ phận Kinh doanh để lên lịch trình.</p>
        </div>
        <div className="search-input-wrap">
          <Search size={15} />
          <input type="text" className="search-input" placeholder="Tìm theo mã YC, Sale phụ trách..." />
        </div>
      </div>

      <div style={{ padding: '16px 28px 0' }}>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 0 }}>
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px', borderRadius: 6, border: 'none',
                background: activeFilter === f.key ? `${f.color}18` : 'transparent',
                color: activeFilter === f.key ? f.color : '#7d8590',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: f.color, flexShrink: 0 }} />
              {f.label}: <strong>{f.count}</strong>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ margin: '12px 28px 20px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div className="card" style={{ flex: 1 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 160 }}>MÃ YC / NGÀY KHỞI HÀNH</th>
                <th>TÓM TẮT YÊU CẦU (SALES GỬI)</th>
                <th style={{ width: 180 }}>NGƯỜI PHỤ TRÁCH (SALES)</th>
                <th style={{ width: 200 }}>TRẠNG THÁI CÔNG VIỆC</th>
                <th style={{ width: 200, textAlign: 'right' }}>HÀNH ĐỘNG CỦA ĐIỀU HÀNH</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t, i) => (
                <tr key={i}>
                  <td>
                    <div className="td-code" style={{ marginBottom: 4 }}>{t.id}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#7d8590' }}>
                      <CalendarDays size={12} /> {t.date}
                    </div>
                  </td>
                  <td>
                    <div className="td-primary" style={{ fontWeight: 600, marginBottom: 4 }}>{t.tourName}</div>
                    {t.details && <div style={{ fontSize: 12, color: '#7d8590' }}>{t.details}</div>}
                    {t.note && <div style={{ fontSize: 12, color: '#f85149', fontStyle: 'italic' }}>{t.note}</div>}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                        {t.salesInitials}
                      </div>
                      <span className="td-primary" style={{ fontSize: 13 }}>{t.salesName}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                      background: t.statusBg, color: t.statusColor,
                      fontSize: 11, fontWeight: 700, padding: '5px 10px', borderRadius: 5,
                      border: `1px solid ${t.statusColor}30`
                    }}>
                      {t.status === 'SẴN SÀNG CHO AI' && <span>✦</span>}
                      {t.status === 'ĐANG CHỈNH SỬA' && <span>✎</span>}
                      {t.status === 'SALES BÁO SỬA (V2)' && <span>●</span>}
                      {t.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {t.action === 'create' && (
                      <button
                        className="btn-primary"
                        style={{ background: '#7c3aed', fontSize: 13, padding: '8px 16px' }}
                        onClick={() => navigate('/workspace/REQ-202604-01')}
                      >
                        Tạo lịch trình AI →
                      </button>
                    )}
                    {t.action === 'open' && (
                      <button
                        className="btn-secondary"
                        style={{ fontSize: 13, fontWeight: 600, padding: '8px 16px' }}
                        onClick={() => navigate('/workspace/REQ-202604-05')}
                      >
                        Mở Workspace →
                      </button>
                    )}
                    {t.action === 'edit' && (
                      <button
                        className="btn-secondary"
                        style={{ fontSize: 13, fontWeight: 600, padding: '8px 16px', color: '#f85149', borderColor: 'rgba(248,81,73,0.3)' }}
                        onClick={() => navigate('/workspace/REQ-202603-22')}
                      >
                        Sửa lại lịch trình →
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default WorkQueue;
