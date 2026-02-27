# Functionality Gaps & Required Fixes

## 🔍 **Detailed Gap Analysis**

### **1. Order Module - SKU List Mode** ⚠️
**Status:** Dropdown exists but functionality not implemented

**Required:**
- When "SKU List" is selected, show a different UI (SKU list selector instead of manual entry)
- Allow bulk SKU selection
- Pre-populate from saved SKU lists

**Current:** Only "Manual" mode works

---

### **2. Transaction Returns - Form Entry** ❌
**Status:** Currently upload-only, needs form-based entry

**Required:**
- Form to link to original transaction
- Select original transaction from list
- Enter return quantity per SKU
- Select return reason from dropdown
- Status workflow (Pending → Approved → Rejected)

**Current:** Only file upload works

---

### **3. Inventory - Missing Pages** ❌
**Status:** Placeholder pages exist

**Required:**
- Stock Movement (In/Out) - Track stock movements
- Stock Transfer - Transfer between locations
- Stock Adjustment - Adjust stock quantities
- Upload Opening Stock - Bulk stock import

**Current:** Only Stock View implemented

---

### **4. Reports - Missing Reports** ❌
**Status:** 5/8 reports implemented

**Missing:**
- Stock Report
- Retailer Performance Report
- Outlet Coverage Report

**Current:** Sales, Sales Return, Target vs Achievement, Scheme, Order reports exist

---

### **5. Settings - Incomplete** ⚠️
**Status:** Only Master Data implemented

**Missing:**
- Reporting Hierarchies setup
- Region/Territory Setup
- Subscription Controls

**Current:** Brands, Categories, SKUs only

---

### **6. Subscription Client View** ❌
**Status:** Not implemented

**Required:**
- Total Users Allowed vs Consumed display
- Plan Info (Start Date, Expiry)
- Upgrade/Downgrade functionality
- Add-on Purchases
- Billing History

**Current:** Super Admin can view, but client view missing

---

### **7. Dashboard - Role-based Views** ⚠️
**Status:** Basic dashboard only

**Required:**
- Admin Dashboard: Total Sales, Active Retailers, Order Pipeline
- Salesperson Dashboard: My Orders, My Targets, Performance
- Retailer Dashboard: Order Status, Offers, Stock
- Charts: Monthly Sales, Target vs Achievement, Retailer Coverage Map, Order Status Overview

**Current:** Single dashboard for all roles

---

### **8. Super Admin - Additional Features** ⚠️
**Status:** Basic features implemented

**Missing:**
- Assign initial admin to each client
- Control SaaS rights module-wise

**Current:** Client management and subscriptions work

---

### **9. Bulk Upload History** ⚠️
**Status:** Upload works, history not tracked

**Required:**
- Track upload history
- Show upload status
- Display upload results over time

**Current:** Upload works but no history

---

## 🎯 **Priority Fix List**

### **High Priority (Must Have):**

1. ✅ **Transaction Returns - Form Entry** (Critical for returns workflow)
2. ✅ **Inventory - Complete Pages** (Core functionality)
3. ✅ **SKU List Mode in Orders** (Required feature)
4. ✅ **Role-based Dashboards** (User experience)

### **Medium Priority (Should Have):**

5. ✅ **Complete Reports** (Analytics)
6. ✅ **Complete Settings** (Configuration)
7. ✅ **Subscription Client View** (SaaS feature)

### **Low Priority (Nice to Have):**

8. ✅ **Bulk Upload History** (Tracking)
9. ✅ **Super Admin - Additional Features** (Advanced admin)

---

## 📋 **Implementation Checklist**

- [ ] Fix Order SKU List mode functionality
- [ ] Add Transaction Returns form-based entry
- [ ] Implement Inventory Movement page
- [ ] Implement Inventory Transfer page
- [ ] Implement Inventory Adjustment page
- [ ] Add Opening Stock upload
- [ ] Add Stock Report
- [ ] Add Retailer Performance Report
- [ ] Add Outlet Coverage Report
- [ ] Add Reporting Hierarchies to Settings
- [ ] Add Region/Territory Setup to Settings
- [ ] Add Subscription Controls to Settings
- [ ] Create Subscription Client View page
- [ ] Create Role-based Dashboard components
- [ ] Add Dashboard charts
- [ ] Add Bulk Upload History tracking

---

**Total Missing Features:** ~15 items
**Current Completion:** ~85%
**Target Completion:** 100%

