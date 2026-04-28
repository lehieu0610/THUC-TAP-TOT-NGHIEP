import React from 'react';
import { Search, Plus, Edit2, Lock, Unlock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const staffData = [
  { id: 'AT-042', name: 'Lê Danh', email: 'danh.le@aitravel.com', role: 'SALES', date: '12/01/2026', lastLogin: 'Hôm nay, 14:20', status: 'ĐANG HOẠT ĐỘNG', statusColor: 'green' },
  { id: 'AT-051', name: 'Nguyễn Điều Hành', email: 'dh.nguyen@aitravel.com', role: 'OPERATOR', date: '05/02/2026', lastLogin: '2 ngày trước', status: 'ĐANG HOẠT ĐỘNG', statusColor: 'green' },
  { id: 'AT-060', name: 'Trần Thực Tập', email: 'intern.tran@aitravel.com', role: 'SALES', date: '01/03/2026', lastLogin: '1 tháng trước', status: 'ĐÃ KHÓA', statusColor: 'red' },
];

const AdminStaffList = () => {
  const navigate = useNavigate();

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Danh sách nhân sự</h1>
          <p className="page-subtitle">Quản lý quyền truy cập và thông tin nhân viên</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/admin/staff/create')}>
          <Plus size={16} /> Thêm nhân sự mới
        </button>
      </div>

      <div className="page-body" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="toolbar" style={{ border: 'none', padding: '0 0 20px 0', gap: 16 }}>
          <div className="search-input-wrap" style={{ flex: 1, maxWidth: 400 }}>
            <Search size={16} />
            <input type="text" className="search-input" placeholder="Tìm tên, email hoặc mã nhân viên..." style={{ width: '100%' }} />
          </div>
          <select className="form-input" style={{ width: 160 }}>
            <option>Tất cả vai trò</option>
            <option>Sales</option>
            <option>Operator</option>
            <option>Manager</option>
            <option>Admin</option>
          </select>
          <select className="form-input" style={{ width: 180 }}>
            <option>Trạng thái: Hoạt động</option>
            <option>Đã khóa</option>
          </select>
        </div>

        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Nhân viên</th>
                <th>Vai trò</th>
                <th>Ngày gia nhập</th>
                <th>Đăng nhập lần cuối</th>
                <th>Trạng thái</th>
                <th style={{ width: 80 }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {staffData.map((staff, idx) => (
                <tr key={idx} style={{ opacity: staff.statusColor === 'red' ? 0.6 : 1 }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="avatar-circle" style={{ background: staff.statusColor === 'red' ? '#30363d' : (idx === 0 ? '#3B82F6' : '#3fb950') }}>
                        {staff.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </div>
                      <div>
                        <div className="td-primary">{staff.name}</div>
                        <div style={{ fontSize: 12 }}>{staff.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-blue" style={{ textTransform: 'uppercase', fontSize: 10, padding: '2px 8px' }}>{staff.role}</span>
                  </td>
                  <td>{staff.date}</td>
                  <td>{staff.lastLogin}</td>
                  <td>
                    <span style={{ fontSize: 11, fontWeight: 600, color: staff.statusColor === 'green' ? '#3fb950' : '#f85149' }}>
                      {staff.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <button style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => navigate(`/admin/staff/edit/${staff.id}`)}>
                        <Edit2 size={16} />
                      </button>
                      <button style={{ color: staff.statusColor === 'green' ? 'var(--text-secondary)' : '#3fb950', cursor: 'pointer' }}>
                        {staff.statusColor === 'green' ? <Lock size={16} /> : <Unlock size={16} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Hiển thị 3 trên tổng số 12 nhân sự
            </div>
            <div className="pagination">
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStaffList;
