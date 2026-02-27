// Organization Types
export interface Organization {
  id: string;
  name: string;
  code: string;
  email: string;
  mobile: string;
  address?: string;
  subscriptionPlan: SubscriptionPlan;
  settings: OrganizationSettings;
  status: 'active' | 'suspended' | 'inactive';
  totalUsers: number;
  activeUsers: number;
  createdAt: string;
}

export interface OrganizationSettings {
  timezone: string;
  currency: string;
  dateFormat: string;
  language: string;
  features: string[]; // Feature flags for module access
}

// User Types
export interface User {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  clientId?: string; // For super admin users who can access multiple clients
  name: string;
  email: string;
  mobile: string;
  username: string;
  role: string;
  reportingTo?: string;
  country: string;
  state: string;
  city: string;
  area: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  createdAt: string;
}

export interface Permission {
  module: string;
  section: string;
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
}

// Channel Types
export interface SalesChannel {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  retailerType: string;
  retailerCategory: string;
  parentSalesChannel?: string;
  reportingHierarchyName: string;
  isdOnCounter: boolean;
  isChild: boolean;
  salesman: string;
  contactPerson: string;
  status: 'active' | 'inactive';
}

export interface Retailer {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  retailerName: string;
  retailerCode: string;
  mobileNumber: string;
  emailId: string;
  country: string;
  state: string;
  city: string;
  pinCode: string;
  addressLine1: string;
  addressLine2?: string;
  openingStockDate: string;
  counterPotentialValue: number;
  counterPotentialVolume: number;
  latitude?: number;
  longitude?: number;
  bankName?: string;
  accountHolderName?: string;
  bankAccountNumber?: string;
  branchLocation?: string;
  ifscCode?: string;
  gstNo?: string;
  gstFile?: string;
  panNo?: string;
  panFile?: string;
  status: 'active' | 'inactive';
}

// Order Types
export interface Order {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  orderNo: string;
  orderFrom: string;
  orderTo: string;
  orderDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'delivered' | 'cancelled';
  items: OrderItem[];
  totalQuantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  brand: string;
  category: string;
  subCategory: string;
  model: string;
  sku: string;
  quantity: number;
}

// Transaction Types
export interface Transaction {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  transactionType: 'primary' | 'intermediary' | 'secondary';
  from: string;
  to: string;
  transactionDate: string;
  items: TransactionItem[];
  notes?: string;
  supportingFile?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface TransactionItem {
  id: string;
  sku: string;
  quantity: number;
}

export interface TransactionReturn {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  originalTransactionId: string;
  returnType: 'primary' | 'intermediary' | 'secondary';
  returnDate: string;
  items: ReturnItem[];
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ReturnItem {
  id: string;
  sku: string;
  returnQuantity: number;
}

// Inventory Types
export interface Stock {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  sku: string;
  brand: string;
  category: string;
  location: string;
  quantity: number;
  batchNo?: string;
  expiryDate?: string;
  mrp: number;
}

export interface StockMovement {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  movementType: 'in' | 'out' | 'transfer';
  sku: string;
  quantity: number;
  fromLocation?: string;
  toLocation?: string;
  movementDate: string;
  reason?: string;
}

// Target Types
export interface Target {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  userId: string;
  brand?: string;
  category?: string;
  sku?: string;
  country?: string;
  state?: string;
  city?: string;
  area?: string;
  period: 'monthly' | 'quarterly';
  periodValue: string; // e.g., "2024-01" for monthly
  targetValue: number;
  targetVolume: number;
  achievementValue: number;
  achievementVolume: number;
  status: 'active' | 'completed' | 'cancelled';
}

// Scheme Types
export interface Scheme {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  applicableTo: 'all' | 'retailer' | 'channel';
  retailerIds?: string[];
  channelIds?: string[];
  status: 'active' | 'inactive' | 'expired';
}

// Report Types
export interface ReportFilter {
  fromDate: string;
  toDate: string;
  brand?: string;
  category?: string;
  geography?: {
    country?: string;
    state?: string;
    city?: string;
    area?: string;
  };
}

// Client/Subscription Types
// Note: Client is used by Super Admin, Organization is used by regular users
// They represent the same entity but from different perspectives
export interface Client {
  id: string;
  name: string;
  email: string;
  mobile: string;
  status: 'active' | 'suspended' | 'inactive';
  subscriptionPlan: SubscriptionPlan;
  totalUsers: number;
  activeUsers: number;
  createdAt: string;
}

// Alias for consistency - Client and Organization are the same entity
export type OrganizationId = string;

export interface SubscriptionPlan {
  id: string;
  name: string;
  maxUsers: number;
  modules: string[];
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
}

// Master Data Types
export interface Brand {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  name: string;
  code: string;
  status: 'active' | 'inactive';
}

export interface Category {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  name: string;
  code: string;
  parentCategoryId?: string;
  status: 'active' | 'inactive';
}

export interface SKU {
  id: string;
  organizationId: string; // SaaS: Tenant isolation
  code: string;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  model?: string;
  uom: string;
  mrp: number;
  taxStructure: string;
  batchEnabled: boolean;
  serialEnabled: boolean;
  status: 'active' | 'inactive';
}

// Geography Types
export interface Country {
  id: string;
  name: string;
  code: string;
}

export interface State {
  id: string;
  name: string;
  code: string;
  countryId: string;
}

export interface City {
  id: string;
  name: string;
  code: string;
  stateId: string;
}

export interface Area {
  id: string;
  name: string;
  code: string;
  cityId: string;
}

