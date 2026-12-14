// Sidebar navigation. `key` is the route (#/key) and, for CRUD pages, the resource name.
export const MENU = [
  { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  {
    group: 'Property', icon: 'building', items: [
      { key: 'buildings', label: 'Buildings', icon: 'building' },
      { key: 'apartments', label: 'Apartments', icon: 'door' },
    ],
  },
  {
    group: 'Tenant', icon: 'users', items: [
      { key: 'tenants', label: 'Tenants', icon: 'users' },
      { key: 'leases', label: 'Leases', icon: 'file' },
      { key: 'archivedLeases', label: 'Archived Leases', icon: 'archive' },
      { key: 'bookings', label: 'Bookings', icon: 'calendar' },
      { key: 'bookingReasons', label: 'Booking reasons', icon: 'list' },
    ],
  },
  {
    group: 'Finance', icon: 'coins', items: [
      { key: 'payments', label: 'Payments', icon: 'cash' },
      { key: 'paymentMethods', label: 'Payment Methods', icon: 'card' },
      { key: 'invoices', label: 'Invoices', icon: 'receipt' },
      { key: 'expenses', label: 'Expenses', icon: 'trendDown' },
      { key: 'expenseCategories', label: 'Expense Categories', icon: 'tag' },
      { key: 'accounts', label: 'Accounts', icon: 'wallet' },
      { key: 'bankDeposits', label: 'Bank Deposits', icon: 'bank' },
    ],
  },
  {
    group: 'Operations', icon: 'wrench', items: [
      { key: 'maintenance', label: 'Maintenance', icon: 'wrench' },
      { key: 'maintenanceCategories', label: 'Maintenance categories', icon: 'tag' },
      { key: 'technicians', label: 'Technicians', icon: 'userCog' },
      { key: 'visitors', label: 'Visitors', icon: 'userCheck' },
    ],
  },
  {
    group: 'Reports', icon: 'pie', items: [
      { key: 'report-all', label: 'All Reports', icon: 'chart' },
      { key: 'report-expenses', label: 'Expenses Report', icon: 'trendDown' },
      { key: 'report-rent', label: 'Rent Collection', icon: 'cash' },
      { key: 'report-occupancy', label: 'Occupancy & Vacancy', icon: 'door' },
      { key: 'report-maintenance', label: 'Maintenance Cost Analysis', icon: 'wrench' },
      { key: 'report-tenant-history', label: 'Tenant History', icon: 'clock' },
      { key: 'report-tenant-statement', label: 'Tenant Statement', icon: 'file' },
      { key: 'report-account-statement', label: 'Account Statement', icon: 'wallet' },
      { key: 'report-pnl', label: 'Profit and Loss', icon: 'trendUp' },
    ],
  },
  {
    group: 'HRM', icon: 'briefcase', items: [
      { key: 'designations', label: 'Designations', icon: 'briefcase' },
      { key: 'salaryStructures', label: 'Salary Structures', icon: 'layers' },
      { key: 'allowances', label: 'Allowances', icon: 'plusCircle' },
      { key: 'deductions', label: 'Deductions', icon: 'minusCircle' },
      { key: 'advances', label: 'Advances', icon: 'dollar' },
      { key: 'payrolls', label: 'Payrolls', icon: 'cash' },
      { key: 'payslips', label: 'Payslips', icon: 'receipt' },
    ],
  },
  {
    group: 'Admin', icon: 'shield', items: [
      { key: 'staff', label: 'Staff Management', icon: 'users' },
      { key: 'roles', label: 'Roles & Permissions', icon: 'key' },
      { key: 'auditLogs', label: 'Audit Logs', icon: 'eye' },
      { key: 'currencies', label: 'Currencies', icon: 'coins' },
      { key: 'backup', label: 'Backup Management', icon: 'database' },
      { key: 'system-update', label: 'System Update', icon: 'refresh' },
      { key: 'sms', label: 'SMS', icon: 'message' },
      { key: 'settings', label: 'Settings', icon: 'settings' },
    ],
  },
];

export function findMenuItem(key) {
  for (const m of MENU) {
    if (m.key === key) return { ...m, group: null };
    if (m.items) {
      const it = m.items.find((i) => i.key === key);
      if (it) return { ...it, group: m.group };
    }
  }
  return null;
}
