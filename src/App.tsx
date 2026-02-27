import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './config/theme';
import { AuthProvider } from './context/AuthContext';
import { TenantProvider } from './context/TenantContext';
import DashboardLayout from './layouts/DashboardLayout';

// Auth Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import OtpLoginPage from './pages/auth/OtpLoginPage';

// Dashboard
import Dashboard from './pages/Dashboard';

// User Management
import UserListPage from './pages/users/UserListPage';
import AddUserPage from './pages/users/AddUserPage';
import EditUserPage from './pages/users/EditUserPage';
import BulkImportUsersPage from './pages/users/BulkImportUsersPage';

// Transactions
import TransactionsPage from './pages/transactions/TransactionsPage';

// Returns
import ReturnsPage from './pages/returns/ReturnsPage';

// Orders
import OrdersPage from './pages/orders/OrdersPage';

// Inventory
import InventoryPage from './pages/inventory/InventoryPage';

// Target
import TargetsPage from './pages/targets/TargetsPage';

// Scheme
import SchemesPage from './pages/schemes/SchemesPage';

// RBAC
import RoleManagementPage from './pages/rbac/RoleManagementPage';
import PermissionMatrixPage from './pages/rbac/PermissionMatrixPage';
import UserRightsPage from './pages/rbac/UserRightsPage';

// Super Admin
import ClientsPage from './pages/super-admin/ClientsPage';
import SubscriptionsPage from './pages/super-admin/SubscriptionsPage';

// Channel Definition
import SalesChannelPage from './pages/channels/SalesChannelPage';
import RetailerPage from './pages/channels/RetailerPage';

// Reports
import ReportsPage from './pages/reports/ReportsPage';
import SalesReportsPage from './pages/reports/SalesReportsPage';
import StockReportsPage from './pages/reports/StockReportsPage';
import OrderReportsPage from './pages/reports/OrderReportsPage';
import MiscellaneousReportsPage from './pages/reports/MiscellaneousReportsPage';

// Settings & Profile
import SettingsPage from './pages/settings/SettingsPage';
import MyProfilePage from './pages/profile/MyProfilePage';
import ChangePasswordPage from './pages/profile/ChangePasswordPage';

// Settings Wrapper Pages
import PeopleSettingsPage from './pages/settings/people/PeopleSettingsPage';
import OrganizationSettingsPage from './pages/settings/organization/OrganizationSettingsPage';
import ProductSettingsPage from './pages/settings/product/ProductSettingsPage';
import ChannelSettingsPage from './pages/settings/channel/ChannelSettingsPage';
import ModuleSettingsPage from './pages/settings/module/ModuleSettingsPage';
import ApplicationSettingsPage from './pages/settings/application/ApplicationSettingsPage';

// Organization Management
import OrganizationManagementPage from './pages/organization/OrganizationSettingsPage';

// SFA Pages
import SFADashboardPage from './pages/sfa/SFADashboardPage';
import VisitPlanningPage from './pages/sfa/visits/VisitPlanningPage';
import VisitExecutionPage from './pages/sfa/visits/VisitExecutionPage';
import VisitHistoryPage from './pages/sfa/visits/VisitHistoryPage';
import MyLeadsPage from './pages/sfa/leads/MyLeadsPage';
import TeamLeadsPage from './pages/sfa/leads/TeamLeadsPage';
import LeadFunnelPage from './pages/sfa/leads/LeadFunnelPage';
import MyActivitiesPage from './pages/sfa/follow-ups/MyActivitiesPage';
import TeamActivitiesPage from './pages/sfa/follow-ups/TeamActivitiesPage';
import OverdueActivitiesPage from './pages/sfa/follow-ups/OverdueActivitiesPage';
import CreateFieldOrderPage from './pages/sfa/field-orders/CreateFieldOrderPage';
import FieldOrderStatusPage from './pages/sfa/field-orders/FieldOrderStatusPage';
import ProductBrochuresPage from './pages/sfa/content/ProductBrochuresPage';
import AnnouncementsPage from './pages/sfa/content/AnnouncementsPage';
import VisitReportPage from './pages/sfa/reports/VisitReportPage';
import LeadReportPage from './pages/sfa/reports/LeadReportPage';
import ActivityReportPage from './pages/sfa/reports/ActivityReportPage';
import ProductivityReportPage from './pages/sfa/reports/ProductivityReportPage';
import CreateLeadPage from './pages/sfa/leads/CreateLeadPage';
import ConvertLeadToCustomerPage from './pages/sfa/leads/ConvertLeadToCustomerPage';
import MyCustomersPage from './pages/sfa/customers/MyCustomersPage';
import CreateCustomerPage from './pages/sfa/customers/CreateCustomerPage';
import CreateActivityPage from './pages/sfa/follow-ups/CreateActivityPage';
import VisitCheckInPage from './pages/sfa/visits/VisitCheckInPage';
import VisitCheckOutPage from './pages/sfa/visits/VisitCheckOutPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <TenantProvider>
        <Router>
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/otp-login" element={<OtpLoginPage />} />

            {/* Protected Routes */}
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />

              {/* User Management */}
              <Route path="users" element={<UserListPage />} />
              <Route path="users/add" element={<AddUserPage />} />
              <Route path="users/:id/edit" element={<EditUserPage />} />
              <Route path="users/bulk-import" element={<BulkImportUsersPage />} />

              {/* Transactions */}
              <Route path="transactions/:tab?" element={<TransactionsPage />} />

              {/* Transaction Returns */}
              <Route path="returns/:tab?" element={<ReturnsPage />} />

              {/* Orders */}
              <Route path="orders/:tab?" element={<OrdersPage />} />

              {/* Inventory */}
              <Route path="inventory/:tab?" element={<InventoryPage />} />

              {/* Target */}
              <Route path="target" element={<TargetsPage />} />
              <Route path="targets" element={<TargetsPage />} />

              {/* Scheme */}
              <Route path="scheme" element={<SchemesPage />} />
              <Route path="schemes" element={<SchemesPage />} />

              {/* RBAC */}
              <Route path="rbac/roles" element={<RoleManagementPage />} />
              <Route path="rbac/permissions" element={<PermissionMatrixPage />} />
              <Route path="rbac/user-rights" element={<UserRightsPage />} />

              {/* Super Admin */}
              <Route path="super-admin/clients" element={<ClientsPage />} />
              <Route path="super-admin/subscriptions" element={<SubscriptionsPage />} />

              {/* Channel Definition */}
              <Route path="channels/sales-channel" element={<SalesChannelPage />} />
              <Route path="channels/retailer" element={<RetailerPage />} />

              {/* Reports */}
              <Route path="reports" element={<ReportsPage />} />
              
              {/* Reports Wrapper Pages with Tabs */}
              <Route path="reports/sales/:tab?" element={<SalesReportsPage />} />
              <Route path="reports/stock/:tab?" element={<StockReportsPage />} />
              <Route path="reports/order/:tab?" element={<OrderReportsPage />} />
              <Route path="reports/miscellaneous/:tab?" element={<MiscellaneousReportsPage />} />

              {/* Settings & Profile */}
              <Route path="settings" element={<SettingsPage />} />
              
              {/* Settings Wrapper Pages with Tabs */}
              <Route path="settings/people/:tab?" element={<PeopleSettingsPage />} />
              <Route path="settings/organization/:tab?" element={<OrganizationSettingsPage />} />
              <Route path="settings/product/:tab?" element={<ProductSettingsPage />} />
              <Route path="settings/channel/:tab?" element={<ChannelSettingsPage />} />
              <Route path="settings/module/:tab?" element={<ModuleSettingsPage />} />
              <Route path="settings/application/:tab?" element={<ApplicationSettingsPage />} />
              
              {/* Organization Settings */}
              <Route path="organization/settings" element={<OrganizationManagementPage />} />
              
              <Route path="profile" element={<MyProfilePage />} />
              <Route path="profile/change-password" element={<ChangePasswordPage />} />

              {/* SFA Routes */}
              <Route path="sfa/dashboard" element={<SFADashboardPage />} />
              
              {/* SFA Visits */}
              <Route path="sfa/visits/planning" element={<VisitPlanningPage />} />
              <Route path="sfa/visits/execution" element={<VisitExecutionPage />} />
              <Route path="sfa/visits/check-in/:visitId" element={<VisitCheckInPage />} />
              <Route path="sfa/visits/check-out/:visitId" element={<VisitCheckOutPage />} />
              <Route path="sfa/visits/history" element={<VisitHistoryPage />} />
              
              {/* SFA Leads */}
              <Route path="sfa/leads/create" element={<CreateLeadPage />} />
              <Route path="sfa/leads/convert/:leadId" element={<ConvertLeadToCustomerPage />} />
              <Route path="sfa/leads/my-leads" element={<MyLeadsPage />} />
              <Route path="sfa/leads/team-leads" element={<TeamLeadsPage />} />
              <Route path="sfa/leads/funnel" element={<LeadFunnelPage />} />
              
              {/* SFA Customers */}
              <Route path="sfa/customers/my-customers" element={<MyCustomersPage />} />
              <Route path="sfa/customers/create" element={<CreateCustomerPage />} />
              
              {/* SFA Follow-ups */}
              <Route path="sfa/follow-ups/create" element={<CreateActivityPage />} />
              <Route path="sfa/follow-ups/my-activities" element={<MyActivitiesPage />} />
              <Route path="sfa/follow-ups/team-activities" element={<TeamActivitiesPage />} />
              <Route path="sfa/follow-ups/overdue" element={<OverdueActivitiesPage />} />
              
              {/* SFA Field Orders */}
              <Route path="sfa/field-orders/create" element={<CreateFieldOrderPage />} />
              <Route path="sfa/field-orders/status" element={<FieldOrderStatusPage />} />
              
              {/* SFA Content */}
              <Route path="sfa/content/brochures" element={<ProductBrochuresPage />} />
              <Route path="sfa/content/announcements" element={<AnnouncementsPage />} />
              
              {/* SFA Reports */}
              <Route path="sfa/reports/visit" element={<VisitReportPage />} />
              <Route path="sfa/reports/lead" element={<LeadReportPage />} />
              <Route path="sfa/reports/activity" element={<ActivityReportPage />} />
              <Route path="sfa/reports/productivity" element={<ProductivityReportPage />} />
            </Route>
          </Routes>
        </Router>
        </TenantProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App; 