import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Calendar, BarChart2, Users,
  ClipboardList, Shield, UserCog, Database,Bot
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/* ── Nav definitions by role ─────────────────────────── */
const NAV_BY_ROLE = {
  sale: [
    { name: 'Tổng quan',                  path: '/overview',    icon: <LayoutDashboard size={17} /> },
    { name: 'Yêu cầu khách hàng',         path: '/requests',    icon: <FileText size={17} /> },
    { name: 'Quản lý Lịch trình',          path: '/schedule',   icon: <Calendar size={17} /> },
    { name: 'Quản lý thông tin đầu vào',   path: '/input-data', icon: <BarChart2 size={17} /> },
    { name: 'Khách hàng',                  path: '/customers',  icon: <Users size={17} /> },
  ],
  operation: [
    { name: 'Tổng quan',           path: '/overview',        icon: <LayoutDashboard size={17} /> },
    { name: 'Quản lý công việc',   path: '/work-queue',      icon: <ClipboardList size={17} /> },
    { name: 'Dữ liệu tham chiếu',  path: '/reference-data',  icon: <Database size={17} /> },
  ],
  manager: [
    { name: 'Báo cáo tổng hợp',      path: '/overview',          icon: <LayoutDashboard size={17} /> },
    { name: 'Quản lý nhân sự',      path: '/staff',             icon: <UserCog size={17} /> },
    { name: 'Phân tích thị trường',  path: '/market-analysis',   icon: <BarChart2 size={17} /> },
  ],
  admin: [
    { name: 'Bảng điều khiển',              path: '/overview',           icon: <LayoutDashboard size={17} /> },
    { name: 'Quản lý Tài khoản',            path: '/admin/staff',        icon: <Users size={17} /> },
    { name: 'Cấu hình Model AI',            path: '/admin/ai-config',    icon: <Shield size={17} /> },
    { name: 'Giám sát AI',                  path: '/admin/ai-logs',    icon: <Bot size={17} /> },
    { name: 'Quản lý Tri thức',             path: '/admin/knowledge',    icon: <Database size={17} /> },
    { name: 'Dữ liệu tham chiếu',           path: '/admin/reference',    icon: <Database size={17} /> },
    { name: 'Nhật ký hệ thống',             path: '/admin/logs',         icon: <FileText size={17} /> }
  ],
};

const ROLE_BADGE = {
  sale:      { label: 'Sale',       color: '#3B82F6' },
  operation: { label: 'Điều hành', color: '#d29922' },
  manager:   { label: 'Quản lý',   color: '#3fb950' },
  admin:     { label: 'Admin',      color: '#f85149' },
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const role = user?.role || 'sale';
  const navItems = NAV_BY_ROLE[role] || NAV_BY_ROLE.sale;
  const badge = ROLE_BADGE[role];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">G+</div>
        <span className="sidebar-logo-text">GPLUS TRAVEL</span>
      </div>

      {/* Role badge */}
      <div style={{ padding: '8px 16px 4px', marginBottom: 2 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          background: `${badge.color}18`, color: badge.color,
          fontSize: 11, fontWeight: 600, padding: '3px 10px',
          borderRadius: 20, border: `1px solid ${badge.color}30`
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: badge.color, display: 'inline-block' }} />
          {badge.label}
        </span>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path + item.name}
            to={item.path}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* User profile + logout */}
      <div className="sidebar-footer" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="avatar-circle">{user?.initials || 'LH'}</div>
          <div>
            <div className="avatar-name">{user?.name || 'Lê Hiếu'}</div>
            <div className="avatar-role">{user?.title || 'Sales Executive'}</div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: '100%', background: 'rgba(248,81,73,0.08)',
            border: '1px solid rgba(248,81,73,0.2)', color: '#f85149',
            borderRadius: 6, padding: '7px 12px', fontSize: 12,
            fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
            textAlign: 'center'
          }}
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
