import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Plus, Search, SlidersHorizontal, MoreHorizontal } from 'lucide-react';

const rows = [
  { id: '#REQ-202604-01', customer: 'Nguyễn Văn A', company: 'Công ty ABC Corp', market: 'Châu Âu', departure: '15/05/2026', pax: 25, status: 'Mới tiếp nhận', statusClass: 'badge-blue' },
  { id: '#REQ-202604-02', customer: 'Trần Thị B',   company: 'Gia đình',         market: 'Nhật Bản', departure: '10/06/2026', pax: 5,  status: 'Đang xử lý',   statusClass: 'badge-yellow' },
  { id: '#REQ-202603-15', customer: 'Lê Công Hiếu', company: 'Khách lẻ ghép đoàn', market: 'Hàn Quốc', departure: '20/04/2026', pax: 2,  status: 'Đã có lịch trình', statusClass: 'badge-green' },
];

const dotColor = { 'badge-blue': '#3B82F6', 'badge-yellow': '#d29922', 'badge-green': '#3fb950' };

const RequestsList = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Danh sách Yêu cầu</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn-icon" style={{ width: 36, height: 36, border: 'none' }}>
            <Bell size={18} />
          </button>
          <button className="btn-primary" onClick={() => navigate('/requests/create')}>
            <Plus size={16} /> Tạo yêu cầu mới
          </button>
        </div>
      </div>

      <div className="page-body" style={{ display: 'flex', flexDirection: 'column', gap: 0, padding: '0' }}>
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', margin: '20px 28px', borderRadius: 10 }}>
          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-input-wrap">
              <Search size={15} />
              <input type="text" className="search-input" placeholder="Tìm theo mã YC, tên khách..." />
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button className="btn-secondary">Tất cả trạng thái</button>
              <button className="btn-secondary">Thị trường</button>
              <button className="btn-secondary"><SlidersHorizontal size={15} /> Bộ lọc</button>
            </div>
          </div>

          {/* Table */}
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>MÃ YC</th>
                  <th>KHÁCH HÀNG</th>
                  <th>THỊ TRƯỜNG</th>
                  <th>KHỞI HÀNH</th>
                  <th>SỐ KHÁCH</th>
                  <th>TRẠNG THÁI</th>
                  <th>THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <td className="td-code">{row.id}</td>
                    <td>
                      <div className="td-primary">{row.customer}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{row.company}</div>
                    </td>
                    <td>{row.market}</td>
                    <td>{row.departure}</td>
                    <td>{row.pax}</td>
                    <td>
                      <span className={`badge ${row.statusClass}`}>
                        <span className="badge-dot" style={{ background: dotColor[row.statusClass] }} />
                        {row.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-icon"
                        style={{ border: 'none', background: 'transparent' }}
                        onClick={() => navigate(`/requests/edit/${row.id.replace('#', '')}`)}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer / Pagination */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderTop: '1px solid var(--border-color)', flexShrink: 0 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Hiển thị 1-3 trong số 45 yêu cầu</span>
            <div className="pagination">
              <button className="pagination-btn">Trước</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">Tiếp</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RequestsList;
