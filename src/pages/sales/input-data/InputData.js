import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, FileText, CheckCircle2, AlertCircle, Settings } from 'lucide-react';

const rows = [
  {
    id: '#ITN-2026-001', customer: 'Nguyễn Văn A', tourDetail: 'Cung đường vàng Nhật Bản', versions: ['V1.0', 'V2.1 (Mới nhất)'],
    versionColors: [null, '#3B82F6'], status: 'Đã hoàn thiện', statusType: 'success', updatedAt: '10 phút trước', action: 'ready'
  },
  {
    id: '#ITN-2026-002', customer: 'Trần Thị B', tourDetail: 'Khám phá Tây Âu: Pháp – Thụy Sĩ', versions: ['V1.0'],
    versionColors: [null], status: 'Đang đợi AI phản hồi', statusType: 'warning', updatedAt: '2 giờ trước', action: 'waiting'
  },
  {
    id: '#ITN-2026-003', customer: 'Lê Công Hiếu', tourDetail: 'Seoul – Nami – Everland', versions: ['V1.0', 'V2.0 (Bị bác bỏ)'],
    versionColors: [null, '#f85149'], status: 'Yêu cầu sửa đổi', statusType: 'danger', updatedAt: 'Hôm qua', action: 'editing'
  },
];

const statusMap = {
  success: { icon: <CheckCircle2 size={14} />, className: 'badge-green' },
  warning: { icon: <Settings size={14} />,     className: 'badge-yellow' },
  danger:  { icon: <AlertCircle size={14} />,   className: 'badge-red' },
};

const InputData = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Theo dõi tiến độ Lịch trình</h1>
        <div className="search-input-wrap">
          <Search size={15} />
          <input type="text" className="search-input" placeholder="Tìm kiếm tour..." />
        </div>
      </div>

      <div style={{ padding: '20px 28px', flex: 1, display: 'flex', flexDirection: 'column', gap: 20, minHeight: 0, overflowY: 'auto' }}>
        {/* Tracker summary cards */}
        <div className="tracker-grid">
          <div className="tracker-card">
            <div className="tracker-card-label" style={{ color: '#3B82F6' }}>Đang chờ AI</div>
            <div className="tracker-card-value">05</div>
          </div>
          <div className="tracker-card">
            <div className="tracker-card-label" style={{ color: '#d29922' }}>Đang chỉnh sửa</div>
            <div className="tracker-card-value">03</div>
          </div>
          <div className="tracker-card">
            <div className="tracker-card-label" style={{ color: '#3fb950' }}>Đã hoàn thiện</div>
            <div className="tracker-card-value">12</div>
          </div>
          <div className="tracker-card">
            <div className="tracker-card-label" style={{ color: '#7c3aed' }}>Đã gửi khách</div>
            <div className="tracker-card-value">08</div>
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>MÃ ITN / KHÁCH HÀNG</th>
                  <th>TÊN TOUR & PHIÊN BẢN</th>
                  <th>TRẠNG THÁI NGHIỆP VỤ</th>
                  <th>CẬP NHẬT</th>
                  <th style={{ textAlign: 'right' }}>HÀNH ĐỘNG SALES</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const s = statusMap[row.statusType];
                  return (
                    <tr key={i}>
                      <td>
                        <div className="td-code" style={{ marginBottom: 3 }}>{row.id}</div>
                        <div className="td-primary">{row.customer}</div>
                      </td>
                      <td>
                        <div className="td-primary" style={{ marginBottom: 6 }}>{row.tourDetail}</div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {row.versions.map((v, vi) => (
                            <span key={vi} style={{
                              background: row.versionColors[vi] ? `${row.versionColors[vi]}1a` : 'rgba(255,255,255,0.07)',
                              color: row.versionColors[vi] || 'var(--text-secondary)',
                              fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4
                            }}>{v}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${s.className}`}>
                          {s.icon} {row.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{row.updatedAt}</td>
                      <td style={{ textAlign: 'right' }}>
                        {row.action === 'ready' && (
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', alignItems: 'center' }}>
                            <button className="btn-icon" onClick={() => navigate(`/input-data/detail/${row.id.replace('#', '')}`)}>
                              <Eye size={15} />
                            </button>
                            <button className="btn-icon">
                              <FileText size={15} />
                            </button>
                            <button className="btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}>
                              GỬI KHÁCH
                            </button>
                          </div>
                        )}
                        {row.action === 'waiting' && (
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>CHỜ XỬ LÝ...</span>
                        )}
                        {row.action === 'editing' && (
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>Đang chờ Điều hành sửa</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default InputData;
