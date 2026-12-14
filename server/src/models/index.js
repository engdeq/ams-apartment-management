import mongoose from 'mongoose';

const S = String, N = Number, D = Date;
const req = (type) => ({ type, required: true });

// Resource name (same as the client route) -> schema fields.
// Related fields are stored as display strings for the MVP; switch them to
// { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant' } when you add populate().
export const DEFINITIONS = {
  buildings: { name: req(S), address: S, city: req(S), floors: N, units: N, status: { type: S, default: 'Active' } },
  apartments: { number: req(S), building: req(S), type: S, floor: N, rent: req(N), status: { type: S, default: 'Vacant' } },
  tenants: { fullName: req(S), phone: req(S), email: S, apartment: S, moveIn: D, status: { type: S, default: 'Active' } },
  leases: { tenant: req(S), apartment: req(S), startDate: req(D), endDate: D, monthlyRent: req(N), deposit: N, status: { type: S, default: 'Active' } },
  archivedLeases: { tenant: req(S), apartment: S, startDate: D, endDate: D, reason: S },
  bookings: { name: req(S), phone: req(S), apartment: S, date: D, reason: S, status: { type: S, default: 'Pending' } },
  bookingReasons: { name: req(S), description: S },
  payments: { tenant: req(S), amount: req(N), method: S, date: req(D), reference: S, status: { type: S, default: 'Paid' } },
  paymentMethods: { name: req(S), description: S },
  invoices: { invoiceNo: req(S), tenant: req(S), amount: req(N), dueDate: D, status: { type: S, default: 'Pending' } },
  expenses: { title: req(S), category: S, building: S, amount: req(N), date: D },
  expenseCategories: { name: req(S), description: S },
  accounts: { name: req(S), bank: S, accountNumber: S, balance: { type: N, default: 0 } },
  bankDeposits: { account: req(S), amount: req(N), date: D, reference: S },
  maintenance: { title: req(S), apartment: S, category: S, technician: S, priority: S, cost: N, status: { type: S, default: 'Pending' } },
  maintenanceCategories: { name: req(S), description: S },
  technicians: { fullName: req(S), phone: S, specialty: S, status: { type: S, default: 'Active' } },
  visitors: { name: req(S), phone: S, visiting: S, date: D, purpose: S },
  designations: { name: req(S), description: S },
  salaryStructures: { name: req(S), baseSalary: N, description: S },
  allowances: { name: req(S), amount: N, description: S },
  deductions: { name: req(S), amount: N, description: S },
  advances: { staff: req(S), amount: req(N), date: D, status: S },
  payrolls: { month: req(S), staffCount: N, total: N, status: S },
  payslips: { staff: req(S), month: S, gross: N, net: N },
  staff: { fullName: req(S), email: req(S), phone: S, designation: S, role: S, salary: N, status: S },
  roles: { name: req(S), permissions: S, description: S },
  currencies: { code: req(S), name: req(S), rate: N, status: S },
};

export const MODELS = {};
for (const [name, fields] of Object.entries(DEFINITIONS)) {
  const schema = new mongoose.Schema(fields, { timestamps: true });
  // dates come back as YYYY-MM-DD so the client date inputs work
  schema.set('toJSON', {
    transform: (_doc, ret) => {
      for (const [k, v] of Object.entries(ret)) if (v instanceof Date && fields[k] && (fields[k] === D || fields[k].type === D)) ret[k] = v.toISOString().slice(0, 10);
      delete ret.__v;
      return ret;
    },
  });
  MODELS[name] = mongoose.model(name, schema, name);
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'Admin' },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);
