import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, X, Send, Lock } from 'lucide-react';

const AdminStaffForm = ({ isEdit = false }) => {
  const navigate = useNavigate();

  return (
    <div className="form-page">
      <div className="form-topbar" style={{ padding: '20px 28px' }}>
        <div className="form-breadcrumb">
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/admin/staff')}>Quản lý tài khoản</span>
          <ChevronRight size={14} />
          <span className="form-breadcrumb-active">{isEdit ? 'Chỉnh sửa thông tin: Lê Danh' : 'Thêm nhân sự mới'}</span>
          {isEdit && (
            <span style={{ marginLeft: 'auto', background: 'rgba(63,185,80,0.1)', color: '#3fb950', padding: '4px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, border: '1px solid rgba(63,185,80,0.2)', position: 'absolute', right: 60 }}>
              ID: AT-042
            </span>
          )}
        </div>
        <button onClick={() => navigate('/admin/staff')} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20} /></button>
      </div>

      <div className="form-scroll-area">
        <div className="form-inner">
          
          {isEdit ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <div className="avatar-circle" style={{ width: 64, height: 64, fontSize: 24, background: '#3B82F6' }}>LD</div>
              <div>
                <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Cập nhật Nhân sự</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Thay đổi quyền hạn hoặc thông tin liên lạc của nhân viên.</p>
              </div>
            </div>
          ) : (
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Đăng ký Tài khoản Nhân sự</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Vui lòng điền đầy đủ thông tin để cấp quyền truy cập hệ thống AI Travel cho nhân viên mới.</p>
            </div>
          )}

          <div className="form-section-card" style={{ marginTop: 0 }}>
            {!isEdit && (
              <div className="form-section-header" style={{ background: 'rgba(59,130,246,0.1)', margin: '-24px -24px 24px -24px', padding: '16px 24px', borderBottom: '1px solid rgba(59,130,246,0.2)', borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>1</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Thông tin cơ bản</div>
              </div>
            )}

            {isEdit && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'rgba(63,185,80,0.05)', border: '1px solid rgba(63,185,80,0.2)', borderRadius: 8, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 500 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3fb950' }} />
                  Tài khoản đang hoạt động
                </div>
                <button style={{ background: 'rgba(248,81,73,0.1)', color: '#f85149', border: '1px solid rgba(248,81,73,0.2)', borderRadius: 6, padding: '6px 16px', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <Lock size={14} /> KHÓA TÀI KHOẢN
                </button>
              </div>
            )}

            <div className="form-row">
              <div className="form-col">
                <label className="form-label">Họ và Tên</label>
                <input type="text" className="form-input" defaultValue={isEdit ? "Lê Danh" : ""} placeholder="VD: Nguyễn Văn A" />
              </div>
              <div className="form-col">
                <label className="form-label">Mã nhân viên (ID)</label>
                <input type="text" className="form-input" defaultValue={isEdit ? "AT-042" : ""} placeholder="Hệ thống tự sinh" readOnly={!isEdit} style={{ background: isEdit ? 'var(--bg-input)' : 'rgba(255,255,255,0.03)' }} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label className="form-label">Email công việc</label>
                <input type="email" className="form-input" defaultValue={isEdit ? "danh.le@aitravel.com" : ""} placeholder="VD: email@aitravel.com" />
              </div>
              <div className="form-col">
                <label className="form-label">Số điện thoại</label>
                <input type="text" className="form-input" defaultValue={isEdit ? "0987.654.321" : ""} placeholder="VD: 0912345678" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-col">
                <label className="form-label">Vai trò hệ thống (Role)</label>
                <select className="form-input">
                  <option>Kinh doanh (Sales)</option>
                  <option>Điều hành (Operator)</option>
                  <option>Quản lý (Manager)</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="form-col">
                <label className="form-label">Phòng ban</label>
                <select className="form-input">
                  <option>Phòng Kinh doanh 1</option>
                  <option>Phòng Điều hành</option>
                </select>
              </div>
            </div>

            {!isEdit && (
              <div className="form-col-full" style={{ marginBottom: 0 }}>
                <label className="form-label">Mật khẩu mặc định</label>
                <input type="text" className="form-input" value="Hệ thống tự sinh" readOnly style={{ background: 'rgba(255,255,255,0.03)' }} />
              </div>
            )}

            {isEdit && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 32 }}>
                <button className="btn-primary" style={{ background: '#3B82F6', width: 200, justifyContent: 'center' }}>ĐẶT LẠI MẬT KHẨU</button>
                <button className="btn-primary" style={{ background: '#3B82F6', width: 200, justifyContent: 'center' }}>LƯU THAY ĐỔI</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {!isEdit && (
        <div className="form-footer">
          <div style={{ color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer' }} onClick={() => navigate('/admin/staff')}>Hủy bỏ</div>
          <div className="form-footer-right">
            <button className="btn-secondary" style={{ background: 'var(--bg-card)', border: 'none' }}>Lưu nháp</button>
            <button className="btn-primary" style={{ background: '#3B82F6', padding: '8px 16px' }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStaffForm;
