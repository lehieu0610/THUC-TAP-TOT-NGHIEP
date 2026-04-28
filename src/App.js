import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import LoginPage        from './pages/login/LoginPage';
import Layout           from './components/Layout';

// Sale pages
import Overview         from './pages/sales/dashboard/Overview';
import RequestsList     from './pages/sales/request/RequestsList';
import RequestForm      from './pages/sales/request/RequestForm';
import InputData        from './pages/sales/input-data/InputData';
import InputDataDetail  from './pages/sales/input-data/InputDataDetail';

// Operation pages
import OverviewOperation from './pages/operation/dashboard/OverviewOperation';
import WorkQueue         from './pages/operation/work-queue/WorkQueue';
import Workspace         from './pages/operation/workspace/Workspace';

// Manager pages
import OverviewManager   from './pages/manager/dashboard/OverviewManager';
import FinancialAnalysis from './pages/manager/financial/FinancialAnalysis';
import StaffList         from './pages/manager/staff/StaffList';

// Admin pages
import AdminDashboard  from './pages/admin/dashboard/AdminDashboard';
import AdminStaffList  from './pages/admin/staff/AdminStaffList';
import AdminStaffForm  from './pages/admin/staff/AdminStaffForm';
import AdminAIConfig   from './pages/admin/ai/AdminAIConfig';
import AdminAILogs         from './pages/admin/ai/AdminAILogs';
import AdminKnowledge      from './pages/admin/ai/AdminKnowledge';
import AdminSystemLogs     from './pages/admin/logs/AdminSystemLogs';
import AdminReferenceData  from './pages/admin/reference/AdminReferenceData';
import AdminReferenceForm  from './pages/admin/reference/AdminReferenceForm';

/* Redirects to login if not authenticated */
const RequireAuth = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

/* Redirects to app if already logged in */
const RequireGuest = ({ children }) => {
  const { user } = useAuth();
  return user ? <Navigate to="/overview" replace /> : children;
};

/* Role-aware Overview component */
const RoleOverview = () => {
  const { user } = useAuth();
  if (user?.role === 'operation') return <OverviewOperation />;
  if (user?.role === 'manager')   return <OverviewManager />;
  if (user?.role === 'admin')     return <AdminDashboard />;
  return <Overview />;
};

/* Simple placeholder for unimplemented pages */
const Placeholder = ({ title }) => (
  <div style={{ padding: '40px 28px' }}>
    <div style={{
      background: '#161b27', border: '1px solid #21262d', borderRadius: 10,
      padding: '48px 32px', textAlign: 'center', maxWidth: 500, margin: '0 auto'
    }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>🚧</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: '#e6edf3', marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 13, color: '#7d8590' }}>Trang này đang được phát triển.</div>
    </div>
  </div>
);

const AppRoutes = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <RequireGuest>
          <LoginPage />
        </RequireGuest>
      }
    />
    <Route
      path="/"
      element={
        <RequireAuth>
          <Layout />
        </RequireAuth>
      }
    >
      <Route index element={<Navigate to="/overview" replace />} />
      <Route path="overview"              element={<RoleOverview />} />

      {/* Sale routes */}
      <Route path="requests"             element={<RequestsList />} />
      <Route path="requests/create"      element={<RequestForm editMode={false} />} />
      <Route path="requests/edit/:id"    element={<RequestForm editMode={true} />} />
      <Route path="input-data"           element={<InputData />} />
      <Route path="input-data/detail/:id" element={<InputDataDetail />} />

      {/* Operation routes */}
      <Route path="work-queue"           element={<WorkQueue />} />
      <Route path="workspace/:id"        element={<Workspace />} />
      <Route path="reference-data"       element={<Placeholder title="Dữ liệu tham chiếu" />} />

      {/* Manager routes */}
      <Route path="financial"            element={<FinancialAnalysis />} />
      <Route path="staff"                element={<StaffList />} />
      <Route path="market-analysis"      element={<Placeholder title="Phân tích thị trường" />} />

      {/* Admin routes */}
      <Route path="admin/staff"          element={<AdminStaffList />} />
      <Route path="admin/staff/create"   element={<AdminStaffForm />} />
      <Route path="admin/staff/edit/:id" element={<AdminStaffForm isEdit={true} />} />
      <Route path="admin/ai-config"      element={<AdminAIConfig />} />
      <Route path="admin/ai-logs"        element={<AdminAILogs />} />
      <Route path="admin/knowledge"      element={<AdminKnowledge />} />
      <Route path="admin/reference"      element={<AdminReferenceData />} />
      <Route path="admin/reference/create" element={<AdminReferenceForm />} />
      <Route path="admin/logs"           element={<AdminSystemLogs />} />
      <Route path="admin/ai-logs"          element={<AdminAILogs />} />

      {/* Shared placeholder routes */}
      <Route path="schedule"             element={<Placeholder title="Quản lý Lịch trình" />} />
      <Route path="customers"            element={<Placeholder title="Khách hàng" />} />
      <Route path="ai-data"              element={<Placeholder title="Dữ liệu AI" />} />
      <Route path="send-customer"        element={<Placeholder title="Gửi khách hàng" />} />
      <Route path="reports"              element={<Placeholder title="Báo cáo & Thống kê" />} />
      <Route path="settings"             element={<Placeholder title="Cài đặt hệ thống" />} />
      <Route path="users"                element={<Placeholder title="Quản lý người dùng" />} />
      </Route>

    <Route path="*" element={<Navigate to="/overview" replace />} />
  </Routes>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
