import React, { useState } from 'react';
import { Search, Edit2, Lock } from 'lucide-react';

const ROLE_COLORS = {
  SALES:    { bg: 'rgba(59,130,246,0.12)', color: '#3b82f6' },
  OPERATOR: { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
  MANAGER:  { bg: 'rgba(124,58,237,0.12)', color: '#7c3aed' },
};

const staff = [
  {
    initials: 'LD', avatarBg: 'linear-gradient(135deg,#7c3aed,#4f46e5)',
    name: 'Lê Danh', email: 'danh.le@aitravel.com',
    role: 'SALES', joined: '12/01/2026', lastLogin: 'Hôm nay, 14:20',
    active: true,
  },
  {
    initials: 'DH', avatarBg: 'linear-gradient(135deg,#10b981,#059669)',
    name: 'Nguyễn Điều Hành', email: 'dh.nguyen@aitravel.com',
    role: 'OPERATOR', joined: '05/02/2026', lastLogin: '2 ngày trước',
    active: true,
  },
  {
    initials: 'TT', avatarBg: 'linear-gradient(135deg,#6b7280,#4b5563)',
    name: 'Trần Thực Tập', email: 'intern.tran@aitravel.com',
    role: 'SALES', joined: '01/03/2026', lastLogin: '1 tháng trước',
    active: false,
  },
];

const StaffList = () => {
  const [search, setSearch] = useState('');

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Danh sách nhân sự</h1>
          <p className="page-subtitle">Quản lý quyền truy cập và thông tin nhân viên</p>
        </div>
      </div>

      <div style={{ padding: '20px 28px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0, overflowY: 'auto' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div className="search-input-wrap" style={{ flex: 1 }}>
            <Search size={15} />
            <input
              type="text"
              className="search-input"
              style={{ width: '100%' }}
              placeholder="Tìm tên, email hoặc mã nhân viên..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn-secondary">Tất cả vai trò</button>
          <button className="btn-secondary">Trạng thái: Hoạt động</button>
        </div>

        {/* Table */}
        <div className="card" style={{ flex: 1 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>NHÂN VIÊN</th>
                <th>VAI TRÒ</th>
                <th>NGÀY GIA NHẬP</th>
                <th>ĐĂNG NHẬP LẦN CUỐI</th>
                <th>TRẠNG THÁI</th>
                <th>THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {staff
                .filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()))
                .map((s, i) => {
                  const rc = ROLE_COLORS[s.role] || ROLE_COLORS.SALES;
                  return (
                    <tr key={i}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: s.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>
                            {s.initials}
                          </div>
                          <div>
                            <div className="td-primary" style={{ fontSize: 13 }}>{s.name}</div>
                            <div style={{ fontSize: 11, color: '#7d8590', marginTop: 2 }}>{s.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ background: rc.bg, color: rc.color, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 5, letterSpacing: '0.04em' }}>
                          {s.role}
                        </span>
                      </td>
                      <td style={{ fontSize: 13, color: s.active ? '#e6edf3' : '#7d8590' }}>{s.joined}</td>
                      <td style={{ fontSize: 13, color: s.active ? '#e6edf3' : '#7d8590' }}>{s.lastLogin}</td>
                      <td>
                        {s.active ? (
                          <span style={{ background: 'rgba(63,185,80,0.1)', color: '#3fb950', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 5 }}>
                            ĐANG HOẠT ĐỘNG
                          </span>
                        ) : (
                          <span style={{ background: 'rgba(248,81,73,0.1)', color: '#f85149', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 5 }}>
                            ĐÃ KHÓA
                          </span>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn-icon" style={{ border: 'none', background: 'transparent', color: '#7d8590' }}><Edit2 size={15} /></button>
                          <button className="btn-icon" style={{ border: 'none', background: 'transparent', color: '#7d8590' }}><Lock size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Footer pagination */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#7d8590' }}>Hiển thị 3 trên tổng số 12 nhân sự</span>
          <div className="pagination">
            <button className="pagination-btn active">1</button>
            <button className="pagination-btn">2</button>
            <button className="pagination-btn">3</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StaffList;
