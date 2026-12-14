// Every CRUD page is generated from this config.
// Field types: text | number | money | date | select | textarea | email | phone
// select fields take `options` (static list) or `optionsFrom` + `optionLabel` (loaded from another resource).

const CITIES = ['Addis Ababa', 'Dire Dawa', 'Hawassa', 'Bahir Dar', 'Mekelle', 'Jigjiga', 'Adama'];

function simple(title, singular, icon, seedNames, extra = []) {
  return {
    title, singular, icon,
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true, icon: 'tag' },
      ...extra,
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
    columns: ['name', ...extra.map((f) => f.key), 'description'],
    seed: seedNames.map((n) => (typeof n === 'string' ? { name: n, description: '' } : n)),
  };
}

export const RESOURCES = {
  buildings: {
    title: 'Buildings', singular: 'Building', icon: 'building',
    fields: [
      { key: 'name', label: 'Building name', type: 'text', required: true, icon: 'building' },
      { key: 'address', label: 'Address', type: 'text', icon: 'mapPin' },
      { key: 'city', label: 'City', type: 'select', options: CITIES, required: true },
      { key: 'floors', label: 'Floors', type: 'number' },
      { key: 'units', label: 'Units', type: 'number' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Under construction', 'Inactive'] },
    ],
    columns: ['name', 'address', 'city', 'floors', 'units', 'status'],
    seed: [
      { name: 'Bole Heights', address: 'Bole, Atlas area', city: 'Addis Ababa', floors: 9, units: 36, status: 'Active' },
      { name: 'Kezira Residence', address: 'Kezira, near railway', city: 'Dire Dawa', floors: 5, units: 20, status: 'Active' },
      { name: 'Sabian Tower', address: 'Sabian main road', city: 'Dire Dawa', floors: 7, units: 28, status: 'Under construction' },
      { name: 'CMC Garden', address: 'CMC Michael', city: 'Addis Ababa', floors: 6, units: 24, status: 'Active' },
      { name: 'Lake View Apartments', address: 'Piassa', city: 'Hawassa', floors: 4, units: 16, status: 'Inactive' },
    ],
  },

  apartments: {
    title: 'Apartments', singular: 'Apartment', icon: 'door',
    fields: [
      { key: 'number', label: 'Apartment no.', type: 'text', required: true, icon: 'hash' },
      { key: 'building', label: 'Building', type: 'select', optionsFrom: 'buildings', optionLabel: 'name', required: true },
      { key: 'type', label: 'Type', type: 'select', options: ['Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'Shop'] },
      { key: 'floor', label: 'Floor', type: 'number' },
      { key: 'rent', label: 'Monthly rent', type: 'money', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Vacant', 'Occupied', 'Reserved', 'Maintenance'] },
    ],
    columns: ['number', 'building', 'type', 'floor', 'rent', 'status'],
    seed: [
      { number: 'A-101', building: 'Bole Heights', type: '2 Bedroom', floor: 1, rent: 18000, status: 'Occupied' },
      { number: 'A-204', building: 'Bole Heights', type: '1 Bedroom', floor: 2, rent: 12500, status: 'Vacant' },
      { number: 'K-03', building: 'Kezira Residence', type: 'Studio', floor: 0, rent: 6500, status: 'Occupied' },
      { number: 'K-12', building: 'Kezira Residence', type: '3 Bedroom', floor: 3, rent: 14000, status: 'Reserved' },
      { number: 'C-501', building: 'CMC Garden', type: '2 Bedroom', floor: 5, rent: 16000, status: 'Occupied' },
      { number: 'C-002', building: 'CMC Garden', type: 'Shop', floor: 0, rent: 22000, status: 'Maintenance' },
    ],
  },

  tenants: {
    title: 'Tenants', singular: 'Tenant', icon: 'users',
    fields: [
      { key: 'fullName', label: 'Full name', type: 'text', required: true, icon: 'user' },
      { key: 'phone', label: 'Phone', type: 'phone', required: true, icon: 'phone' },
      { key: 'email', label: 'Email', type: 'email', icon: 'mail' },
      { key: 'apartment', label: 'Apartment', type: 'select', optionsFrom: 'apartments', optionLabel: 'number' },
      { key: 'moveIn', label: 'Move-in date', type: 'date' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Pending', 'Moved out'] },
    ],
    columns: ['fullName', 'phone', 'email', 'apartment', 'moveIn', 'status'],
    seed: [
      { fullName: 'Abdi Mohamed', phone: '+251 911 223 344', email: 'abdi@mail.com', apartment: 'A-101', moveIn: '2026-02-01', status: 'Active' },
      { fullName: 'Hanna Tesfaye', phone: '+251 922 556 677', email: 'hanna@mail.com', apartment: 'K-03', moveIn: '2025-11-15', status: 'Active' },
      { fullName: 'Yonas Bekele', phone: '+251 913 889 900', email: 'yonas@mail.com', apartment: 'C-501', moveIn: '2026-06-10', status: 'Active' },
      { fullName: 'Fadumo Ali', phone: '+251 915 101 202', email: 'fadumo@mail.com', apartment: 'K-12', moveIn: '2027-01-01', status: 'Pending' },
    ],
  },

  leases: {
    title: 'Leases', singular: 'Lease', icon: 'file',
    fields: [
      { key: 'tenant', label: 'Tenant', type: 'select', optionsFrom: 'tenants', optionLabel: 'fullName', required: true },
      { key: 'apartment', label: 'Apartment', type: 'select', optionsFrom: 'apartments', optionLabel: 'number', required: true },
      { key: 'startDate', label: 'Start date', type: 'date', required: true },
      { key: 'endDate', label: 'End date', type: 'date' },
      { key: 'monthlyRent', label: 'Monthly rent', type: 'money', required: true },
      { key: 'deposit', label: 'Deposit', type: 'money' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Pending', 'Expired', 'Archived'] },
    ],
    columns: ['tenant', 'apartment', 'startDate', 'endDate', 'monthlyRent', 'status'],
    seed: [
      { tenant: 'Abdi Mohamed', apartment: 'A-101', startDate: '2026-02-01', endDate: '2027-01-31', monthlyRent: 18000, deposit: 36000, status: 'Active' },
      { tenant: 'Hanna Tesfaye', apartment: 'K-03', startDate: '2025-11-15', endDate: '2026-11-14', monthlyRent: 6500, deposit: 13000, status: 'Expired' },
      { tenant: 'Yonas Bekele', apartment: 'C-501', startDate: '2026-06-10', endDate: '2027-06-09', monthlyRent: 16000, deposit: 32000, status: 'Active' },
    ],
  },

  archivedLeases: {
    title: 'Archived Leases', singular: 'Archived lease', icon: 'archive',
    fields: [
      { key: 'tenant', label: 'Tenant', type: 'text', required: true, icon: 'user' },
      { key: 'apartment', label: 'Apartment', type: 'text', icon: 'door' },
      { key: 'startDate', label: 'Start date', type: 'date' },
      { key: 'endDate', label: 'End date', type: 'date' },
      { key: 'reason', label: 'Reason', type: 'textarea' },
    ],
    columns: ['tenant', 'apartment', 'startDate', 'endDate', 'reason'],
    seed: [
      { tenant: 'Samira Hassan', apartment: 'A-204', startDate: '2024-03-01', endDate: '2025-02-28', reason: 'Moved to Dire Dawa' },
    ],
  },

  bookings: {
    title: 'Bookings', singular: 'Booking', icon: 'calendar',
    fields: [
      { key: 'name', label: 'Client name', type: 'text', required: true, icon: 'user' },
      { key: 'phone', label: 'Phone', type: 'phone', required: true, icon: 'phone' },
      { key: 'apartment', label: 'Apartment', type: 'select', optionsFrom: 'apartments', optionLabel: 'number' },
      { key: 'date', label: 'Booking date', type: 'date' },
      { key: 'reason', label: 'Reason', type: 'select', optionsFrom: 'bookingReasons', optionLabel: 'name' },
      { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Cancelled'] },
    ],
    columns: ['name', 'phone', 'apartment', 'date', 'reason', 'status'],
    seed: [
      { name: 'Mahlet Girma', phone: '+251 930 111 222', apartment: 'A-204', date: '2026-12-20', reason: 'Viewing', status: 'Pending' },
      { name: 'Ahmed Yusuf', phone: '+251 921 333 444', apartment: 'K-12', date: '2026-12-16', reason: 'Reservation', status: 'Approved' },
    ],
  },

  bookingReasons: simple('Booking reasons', 'Booking reason', 'list', ['Viewing', 'Reservation', 'Short stay']),

  payments: {
    title: 'Payments', singular: 'Payment', icon: 'cash',
    fields: [
      { key: 'tenant', label: 'Tenant', type: 'select', optionsFrom: 'tenants', optionLabel: 'fullName', required: true },
      { key: 'amount', label: 'Amount', type: 'money', required: true },
      { key: 'method', label: 'Method', type: 'select', optionsFrom: 'paymentMethods', optionLabel: 'name' },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'reference', label: 'Reference', type: 'text', icon: 'hash' },
      { key: 'status', label: 'Status', type: 'select', options: ['Paid', 'Pending', 'Overdue'] },
    ],
    columns: ['tenant', 'amount', 'method', 'date', 'reference', 'status'],
    seed: [
      { tenant: 'Abdi Mohamed', amount: 18000, method: 'Telebirr', date: '2026-12-01', reference: 'TB-88213', status: 'Paid' },
      { tenant: 'Yonas Bekele', amount: 16000, method: 'CBE Birr', date: '2026-12-03', reference: 'CBE-5521', status: 'Paid' },
      { tenant: 'Hanna Tesfaye', amount: 6500, method: 'Cash', date: '2026-12-05', reference: 'CSH-019', status: 'Pending' },
      { tenant: 'Fadumo Ali', amount: 14000, method: 'Bank transfer', date: '2026-11-28', reference: 'AWB-7740', status: 'Overdue' },
    ],
  },

  paymentMethods: simple('Payment Methods', 'Payment method', 'card', ['Telebirr', 'CBE Birr', 'Cash', 'Bank transfer', 'M-Pesa']),

  invoices: {
    title: 'Invoices', singular: 'Invoice', icon: 'receipt',
    fields: [
      { key: 'invoiceNo', label: 'Invoice no.', type: 'text', required: true, icon: 'hash' },
      { key: 'tenant', label: 'Tenant', type: 'select', optionsFrom: 'tenants', optionLabel: 'fullName', required: true },
      { key: 'amount', label: 'Amount', type: 'money', required: true },
      { key: 'dueDate', label: 'Due date', type: 'date' },
      { key: 'status', label: 'Status', type: 'select', options: ['Paid', 'Pending', 'Overdue'] },
    ],
    columns: ['invoiceNo', 'tenant', 'amount', 'dueDate', 'status'],
    seed: [
      { invoiceNo: 'INV-2026-001', tenant: 'Abdi Mohamed', amount: 18000, dueDate: '2026-12-05', status: 'Paid' },
      { invoiceNo: 'INV-2026-002', tenant: 'Hanna Tesfaye', amount: 6500, dueDate: '2026-12-05', status: 'Pending' },
      { invoiceNo: 'INV-2026-003', tenant: 'Fadumo Ali', amount: 14000, dueDate: '2026-11-30', status: 'Overdue' },
    ],
  },

  expenses: {
    title: 'Expenses', singular: 'Expense', icon: 'trendDown',
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true, icon: 'note' },
      { key: 'category', label: 'Category', type: 'select', optionsFrom: 'expenseCategories', optionLabel: 'name' },
      { key: 'building', label: 'Building', type: 'select', optionsFrom: 'buildings', optionLabel: 'name' },
      { key: 'amount', label: 'Amount', type: 'money', required: true },
      { key: 'date', label: 'Date', type: 'date' },
    ],
    columns: ['title', 'category', 'building', 'amount', 'date'],
    seed: [
      { title: 'Water pump repair', category: 'Repairs', building: 'Bole Heights', amount: 4200, date: '2026-12-02' },
      { title: 'Electricity bill', category: 'Utilities', building: 'Kezira Residence', amount: 7800, date: '2026-12-01' },
      { title: 'Security guard salary', category: 'Salaries', building: 'CMC Garden', amount: 9000, date: '2026-11-30' },
    ],
  },

  expenseCategories: simple('Expense Categories', 'Expense category', 'tag', ['Repairs', 'Utilities', 'Salaries', 'Cleaning', 'Taxes']),

  accounts: {
    title: 'Accounts', singular: 'Account', icon: 'wallet',
    fields: [
      { key: 'name', label: 'Account name', type: 'text', required: true, icon: 'wallet' },
      { key: 'bank', label: 'Bank', type: 'select', options: ['CBE', 'Awash Bank', 'Dashen Bank', 'Abyssinia', 'Telebirr', 'Cash'] },
      { key: 'accountNumber', label: 'Account no.', type: 'text', icon: 'hash' },
      { key: 'balance', label: 'Balance', type: 'money' },
    ],
    columns: ['name', 'bank', 'accountNumber', 'balance'],
    seed: [
      { name: 'Main rent account', bank: 'CBE', accountNumber: '1000•••4521', balance: 482000 },
      { name: 'Maintenance fund', bank: 'Awash Bank', accountNumber: '0132•••8810', balance: 96500 },
    ],
  },

  bankDeposits: {
    title: 'Bank Deposits', singular: 'Bank deposit', icon: 'bank',
    fields: [
      { key: 'account', label: 'Account', type: 'select', optionsFrom: 'accounts', optionLabel: 'name', required: true },
      { key: 'amount', label: 'Amount', type: 'money', required: true },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'reference', label: 'Reference', type: 'text', icon: 'hash' },
    ],
    columns: ['account', 'amount', 'date', 'reference'],
    seed: [
      { account: 'Main rent account', amount: 34000, date: '2026-12-04', reference: 'DEP-4410' },
    ],
  },

  maintenance: {
    title: 'Maintenance', singular: 'Maintenance request', icon: 'wrench',
    fields: [
      { key: 'title', label: 'Issue', type: 'text', required: true, icon: 'wrench' },
      { key: 'apartment', label: 'Apartment', type: 'select', optionsFrom: 'apartments', optionLabel: 'number' },
      { key: 'category', label: 'Category', type: 'select', optionsFrom: 'maintenanceCategories', optionLabel: 'name' },
      { key: 'technician', label: 'Technician', type: 'select', optionsFrom: 'technicians', optionLabel: 'fullName' },
      { key: 'priority', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Urgent'] },
      { key: 'cost', label: 'Cost', type: 'money' },
      { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'In progress', 'Completed'] },
    ],
    columns: ['title', 'apartment', 'category', 'technician', 'priority', 'cost', 'status'],
    seed: [
      { title: 'Leaking kitchen sink', apartment: 'A-101', category: 'Plumbing', technician: 'Tadesse Alemu', priority: 'High', cost: 1500, status: 'In progress' },
      { title: 'Broken door lock', apartment: 'K-03', category: 'Carpentry', technician: 'Mustafa Omar', priority: 'Medium', cost: 800, status: 'Completed' },
      { title: 'No power in bedroom', apartment: 'C-501', category: 'Electrical', technician: 'Tadesse Alemu', priority: 'Urgent', cost: 0, status: 'Pending' },
    ],
  },

  maintenanceCategories: simple('Maintenance categories', 'Maintenance category', 'tag', ['Plumbing', 'Electrical', 'Carpentry', 'Painting']),

  technicians: {
    title: 'Technicians', singular: 'Technician', icon: 'userCog',
    fields: [
      { key: 'fullName', label: 'Full name', type: 'text', required: true, icon: 'user' },
      { key: 'phone', label: 'Phone', type: 'phone', icon: 'phone' },
      { key: 'specialty', label: 'Specialty', type: 'select', optionsFrom: 'maintenanceCategories', optionLabel: 'name' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
    ],
    columns: ['fullName', 'phone', 'specialty', 'status'],
    seed: [
      { fullName: 'Tadesse Alemu', phone: '+251 911 000 111', specialty: 'Electrical', status: 'Active' },
      { fullName: 'Mustafa Omar', phone: '+251 915 222 333', specialty: 'Carpentry', status: 'Active' },
    ],
  },

  visitors: {
    title: 'Visitors', singular: 'Visitor', icon: 'userCheck',
    fields: [
      { key: 'name', label: 'Visitor name', type: 'text', required: true, icon: 'user' },
      { key: 'phone', label: 'Phone', type: 'phone', icon: 'phone' },
      { key: 'visiting', label: 'Visiting tenant', type: 'select', optionsFrom: 'tenants', optionLabel: 'fullName' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'purpose', label: 'Purpose', type: 'text', icon: 'note' },
    ],
    columns: ['name', 'phone', 'visiting', 'date', 'purpose'],
    seed: [
      { name: 'Ibrahim Said', phone: '+251 940 555 666', visiting: 'Abdi Mohamed', date: '2026-12-13', purpose: 'Family visit' },
    ],
  },

  designations: simple('Designations', 'Designation', 'briefcase', ['Property Manager', 'Accountant', 'Security', 'Cleaner']),
  salaryStructures: simple('Salary Structures', 'Salary structure', 'layers', [{ name: 'Standard staff', baseSalary: 8000, description: '' }], [
    { key: 'baseSalary', label: 'Base salary', type: 'money' },
  ]),
  allowances: simple('Allowances', 'Allowance', 'plusCircle', [{ name: 'Transport', amount: 1200, description: '' }, { name: 'Housing', amount: 2500, description: '' }], [
    { key: 'amount', label: 'Amount', type: 'money' },
  ]),
  deductions: simple('Deductions', 'Deduction', 'minusCircle', [{ name: 'Pension (7%)', amount: 0, description: '' }, { name: 'Income tax', amount: 0, description: '' }], [
    { key: 'amount', label: 'Amount', type: 'money' },
  ]),

  advances: {
    title: 'Advances', singular: 'Advance', icon: 'dollar',
    fields: [
      { key: 'staff', label: 'Staff', type: 'select', optionsFrom: 'staff', optionLabel: 'fullName', required: true },
      { key: 'amount', label: 'Amount', type: 'money', required: true },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Paid'] },
    ],
    columns: ['staff', 'amount', 'date', 'status'],
    seed: [{ staff: 'Selam Haile', amount: 3000, date: '2026-12-08', status: 'Approved' }],
  },

  payrolls: {
    title: 'Payrolls', singular: 'Payroll', icon: 'cash',
    fields: [
      { key: 'month', label: 'Month', type: 'text', required: true, icon: 'calendar' },
      { key: 'staffCount', label: 'Staff', type: 'number' },
      { key: 'total', label: 'Total', type: 'money' },
      { key: 'status', label: 'Status', type: 'select', options: ['Draft', 'Approved', 'Paid'] },
    ],
    columns: ['month', 'staffCount', 'total', 'status'],
    seed: [{ month: 'November 2026', staffCount: 6, total: 61000, status: 'Paid' }, { month: 'December 2026', staffCount: 6, total: 62500, status: 'Draft' }],
  },

  payslips: {
    title: 'Payslips', singular: 'Payslip', icon: 'receipt',
    fields: [
      { key: 'staff', label: 'Staff', type: 'select', optionsFrom: 'staff', optionLabel: 'fullName', required: true },
      { key: 'month', label: 'Month', type: 'text', icon: 'calendar' },
      { key: 'gross', label: 'Gross', type: 'money' },
      { key: 'net', label: 'Net', type: 'money' },
    ],
    columns: ['staff', 'month', 'gross', 'net'],
    seed: [{ staff: 'Selam Haile', month: 'November 2026', gross: 12000, net: 10150 }],
  },

  staff: {
    title: 'Staff Management', singular: 'Staff member', icon: 'users',
    fields: [
      { key: 'fullName', label: 'Full name', type: 'text', required: true, icon: 'user' },
      { key: 'email', label: 'Email', type: 'email', required: true, icon: 'mail' },
      { key: 'phone', label: 'Phone', type: 'phone', icon: 'phone' },
      { key: 'designation', label: 'Designation', type: 'select', optionsFrom: 'designations', optionLabel: 'name' },
      { key: 'role', label: 'Role', type: 'select', optionsFrom: 'roles', optionLabel: 'name' },
      { key: 'salary', label: 'Salary', type: 'money' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
    ],
    columns: ['fullName', 'email', 'designation', 'role', 'salary', 'status'],
    seed: [
      { fullName: 'Selam Haile', email: 'selam@ams.com', phone: '+251 911 777 888', designation: 'Accountant', role: 'Accountant', salary: 12000, status: 'Active' },
      { fullName: 'Hassan Abdullahi', email: 'hassan@ams.com', phone: '+251 915 999 000', designation: 'Property Manager', role: 'Manager', salary: 18000, status: 'Active' },
    ],
  },

  roles: simple('Roles & Permissions', 'Role', 'key', [
    { name: 'Admin', permissions: 'All', description: 'Full access' },
    { name: 'Manager', permissions: 'Property, Tenant, Operations', description: '' },
    { name: 'Accountant', permissions: 'Finance, Reports', description: '' },
  ], [{ key: 'permissions', label: 'Permissions', type: 'text', icon: 'lock' }]),

  currencies: {
    title: 'Currencies', singular: 'Currency', icon: 'coins',
    fields: [
      { key: 'code', label: 'Code', type: 'text', required: true, icon: 'hash' },
      { key: 'name', label: 'Name', type: 'text', required: true, icon: 'coins' },
      { key: 'rate', label: 'Rate to ETB', type: 'number' },
      { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
    ],
    columns: ['code', 'name', 'rate', 'status'],
    seed: [
      { code: 'ETB', name: 'Ethiopian Birr', rate: 1, status: 'Active' },
      { code: 'USD', name: 'US Dollar', rate: 155, status: 'Active' },
    ],
  },
};
