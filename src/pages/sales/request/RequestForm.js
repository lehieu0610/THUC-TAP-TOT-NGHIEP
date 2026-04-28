import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Info, Send, Trash2, ChevronDown, Calendar } from 'lucide-react';
import { demoCustomers } from '../../../data/mockCustomers';

const RequestForm = ({ editMode = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const requestId = id ? `#${id}` : '#REQ-202604-01';

  return (
    <div className="form-page">
      {/* Topbar */}
      <div className="form-topbar">
        <div className="form-breadcrumb">
          <span>Yêu cầu khách hàng</span>
          <span style={{ margin: '0 4px', opacity: 0.5 }}>›</span>
          <span className="form-breadcrumb-active">
            {editMode ? `Chỉnh sửa ${requestId}` : 'Tạo yêu cầu mới'}
          </span>
        </div>
        <button onClick={() => navigate('/requests')} style={{ color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
          <X size={22} />
        </button>
      </div>

      {/* Scroll area */}
      <div className="form-scroll-area">
        <div className="form-inner">
          {/* Title row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <h1 className="form-title">
                {editMode
                  ? <><span>{`Chỉnh sửa Yêu cầu `}</span><span style={{ color: '#3B82F6' }}>{requestId}</span></>
                  : 'Khởi tạo Yêu cầu Tour'}
              </h1>
              <p className="form-subtitle">
                {editMode ? 'Tạo lúc 08:30, 13/04/2026 bởi Lê Danh' : 'Điền thông tin chi tiết để AI có thể phân tích và đưa ra lịch trình tối ưu nhất.'}
              </p>
            </div>
            {editMode && (
              <span className="badge badge-yellow" style={{ flexShrink: 0 }}>
                <span className="badge-dot" style={{ background: '#d29922' }} />
                Đang xử lý
              </span>
            )}
          </div>

          {/* Section card */}
          <div className="form-section-card">
            <div className="form-section-header">
              <div className="form-section-icon">
                <Info size={13} />
              </div>
              <span className="form-section-title">1. Thông tin cơ bản</span>
            </div>

            {/* Khách hàng */}
            <div className="form-col-full">
              <label className="form-label">Khách hàng <span className="required-star">*</span></label>
              <div className="form-input-with-icon">
                <select className="form-input" defaultValue={editMode ? 'CUST-001' : ''}>
                  {!editMode && <option value="">-- Chọn khách hàng đã có --</option>}
                  {demoCustomers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} - {customer.company}
                    </option>
                  ))}
                </select>
                <span className="form-input-icon"><ChevronDown size={14} /></span>
              </div>
              {!editMode && <div className="form-hint">+ Thêm khách hàng mới</div>}
            </div>

            {/* Thị trường + Ngày */}
            <div className="form-row">
              <div className="form-col">
                <label className="form-label">Thị trường</label>
                <div className="form-input-with-icon">
                  <select className="form-input" defaultValue={editMode ? 'Châu Âu' : 'Châu Á'}>
                    <option>Châu Á</option>
                    <option>Châu Âu</option>
                    <option>Nhật Bản</option>
                    <option>Hàn Quốc</option>
                  </select>
                  <span className="form-input-icon"><ChevronDown size={14} /></span>
                </div>
              </div>
              <div className="form-col">
                <label className="form-label">Ngày khởi hành dự kiến</label>
                <div className="form-input-with-icon">
                  <input type="text" className="form-input" placeholder="mm/dd/yyyy" defaultValue={editMode ? '05/15/2026' : ''} />
                  <span className="form-input-icon"><Calendar size={14} /></span>
                </div>
              </div>
            </div>

            {/* Số ngày + Số khách */}
            <div className="form-row">
              <div className="form-col">
                <label className="form-label">Tổng số ngày đi</label>
                <div className="form-input-with-suffix">
                  <input type="text" className="form-input" placeholder="Ví dụ: 5" defaultValue={editMode ? '10' : ''} />
                  <span className="form-input-suffix">Ngày</span>
                </div>
              </div>
              <div className="form-col">
                <label className="form-label">Số lượng khách</label>
                <div className="form-input-with-suffix">
                  <input type="text" className="form-input" placeholder="Ví dụ: 15" defaultValue={editMode ? '25' : ''} />
                  <span className="form-input-suffix">Người</span>
                </div>
              </div>
            </div>

            {/* Mục tiêu */}
            <div>
              <label className="form-label">Mục tiêu chuyến đi</label>
              <textarea
                className="form-textarea"
                placeholder="Tham quan, Nghỉ dưỡng, Khen thưởng công ty..."
                defaultValue={editMode ? 'Tham quan kết hợp khen thưởng nhân viên xuất sắc' : ''}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="form-footer">
        <div>
          {editMode && (
            <button className="btn-danger">
              <Trash2 size={16} /> Xóa yêu cầu
            </button>
          )}
        </div>
        <div className="form-footer-right">
          <button
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13 }}
            onClick={() => navigate('/requests')}
          >
            {editMode ? 'Hủy thay đổi' : 'Hủy bỏ'}
          </button>
          {editMode ? (
            <button className="btn-primary" onClick={() => navigate('/requests')}>
              Cập nhật Yêu cầu
            </button>
          ) : (
            <>
              <button className="btn-secondary">Lưu nháp</button>
              <button className="btn-primary" style={{ width: 38, height: 38, padding: 0, borderRadius: '50%', justifyContent: 'center' }} onClick={() => navigate('/requests')}>
                <Send size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestForm;
