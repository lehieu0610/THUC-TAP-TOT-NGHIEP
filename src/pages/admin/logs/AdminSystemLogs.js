import React from 'react';
import { Search, Download, ListFilter } from 'lucide-react';

const auditData = [
  { id: 'ITN-001', time: '22:05:14', user: 'SALE_DANH', summary: 'Tạo lịch trình Nhật Bản 7 ngày...', model: 'GPT-4o', status: 'success' },
  { id: 'ITN-002', time: '22:04:10', user: 'OP_HIEU', summary: 'Chỉnh sửa Ngày 3: Thêm bảo tàn...', model: 'Gemini 1.5', status: 'success', active: true },
  { id: 'ITN-ERR', time: '21:58:02', user: 'SALE_LAN', summary: 'Invalid prompt: "Hãy tạo tour đi thám hiểm..."', model: 'GPT-4o', status: 'error' },
];

const AdminSystemLogs = () => {
  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header" style={{ padding: '24px 28px', borderBottom: 'none' }}>
        <div>
          <h1 className="page-title">Nhật ký hệ thống</h1>
          <p className="page-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: 11, marginTop: 4 }}>LIVE SYSTEM REQUESTS LOG</p>
        </div>
        <button className="btn-primary" style={{ background: '#3B82F6' }}>
          <Download size={16} /> Xuất Báo cáo Logs
        </button>
      </div>

      <div className="page-body" style={{ padding: '0 28px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
          <div className="card" style={{ padding: '20px', width: 240, flexShrink: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>TRẠNG THÁI GHI LOG</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#3fb950', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3fb950' }} />
              Đang hoạt động
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>TRUY VẤN (24H)</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'baseline', gap: 8 }}>
              1,402 <span style={{ fontSize: 12, color: '#3fb950', fontWeight: 600 }}>+12%</span>
            </div>
          </div>

          <div className="card" style={{ flex: 1, padding: '20px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 16 }}>BỘ LỌC & TÌM KIẾM NHANH</div>
            <div style={{ display: 'flex', gap: 16 }}>
              <div className="search-input-wrap" style={{ flex: 1 }}>
                <Search size={16} />
                <input type="text" className="search-input" placeholder="Tìm theo Prompt, Mã yêu cầu, User..." style={{ width: '100%', background: 'var(--bg-main)' }} />
              </div>
              <select className="form-input" style={{ width: 200, background: 'var(--bg-main)' }}>
                <option>Tất cả Model AI</option>
                <option>GPT-4o</option>
                <option>Gemini 1.5</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, flex: 1, minHeight: 0 }}>
          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>LIVE AUDIT (NHẤN ĐỂ XEM CHI TIẾT)</div>
              <div style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6', fontSize: 10, fontWeight: 600, padding: '4px 8px', borderRadius: 4 }}>THÁNG NÀY</div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ color: 'var(--text-secondary)', fontSize: 12, fontFamily: 'monospace' }}>
                    <th style={{ padding: '12px 20px', fontWeight: 'normal' }}>Mã Tour</th>
                    <th style={{ padding: '12px 20px', fontWeight: 'normal' }}>Timestamp</th>
                    <th style={{ padding: '12px 20px', fontWeight: 'normal' }}>User</th>
                    <th style={{ padding: '12px 20px', fontWeight: 'normal' }}>Prompt Summary</th>
                    <th style={{ padding: '12px 20px', fontWeight: 'normal', textAlign: 'right' }}>Model</th>
                  </tr>
                </thead>
                <tbody style={{ fontFamily: 'monospace', fontSize: 13 }}>
                  {auditData.map((row, idx) => (
                    <tr key={idx} style={{ 
                      background: row.active ? 'rgba(255,255,255,0.03)' : (row.status === 'error' ? 'rgba(248,81,73,0.05)' : 'transparent'),
                      cursor: 'pointer',
                      borderBottom: '1px solid var(--border-color)'
                    }}>
                      <td style={{ padding: '16px 20px', color: row.status === 'error' ? '#f85149' : 'var(--text-primary)', fontWeight: 600 }}>[{row.id}]</td>
                      <td style={{ padding: '16px 20px', color: row.status === 'error' ? '#f85149' : 'var(--text-secondary)' }}>{row.time}</td>
                      <td style={{ padding: '16px 20px', color: row.status === 'error' ? '#f85149' : 'var(--text-secondary)' }}>{row.user}</td>
                      <td style={{ padding: '16px 20px', color: row.status === 'error' ? '#f85149' : 'var(--text-primary)', fontStyle: row.status === 'error' ? 'italic' : 'normal' }}>{row.summary}</td>
                      <td style={{ padding: '16px 20px', color: row.status === 'error' ? '#f85149' : 'var(--text-secondary)', textAlign: 'right' }}>{row.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ width: 380, flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ListFilter size={16} color="#3B82F6" />
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>INSPECT TRUY VẤN</div>
            </div>
            <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24, fontSize: 11, fontFamily: 'monospace' }}>
                <div>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>Request ID:</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>req_ITN002</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>Model:</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Gemini 1.5</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>Latency:</div>
                  <div style={{ color: '#3fb950', fontWeight: 600 }}>840ms</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>Cost:</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>$0.04</div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 8, padding: '16px', marginBottom: 16 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#3B82F6', letterSpacing: '1px', marginBottom: 12 }}>USER PROMPT INPUT:</div>
                <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                  "Tôi cần chỉnh sửa Ngày 3 của tour Châu Âu. Hãy thay đổi điểm tham quan bảo tàng Orsay bằng bảo tàng Louvre và gợi ý một nhà hàng Pháp 5 sao gần đó."
                </div>
              </div>

              <div style={{ background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: 8, padding: '16px' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#3fb950', letterSpacing: '1px', marginBottom: 12 }}>AI RESPONSE OUTPUT:</div>
                <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                  "Day 3: Louvre & Fine Dining. 09:00: Private Tour of Louvre Museum (Replace Orsay). 13:00: Lunch at Guy Savoy (5-star French). 15:00:..."
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSystemLogs;
