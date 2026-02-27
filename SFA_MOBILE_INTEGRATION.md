# SFA Mobile App Integration with DMS System

## Overview

This document outlines how the **SFA Mobile Flutter App** (`/Users/admin/Downloads/SFA_Mobile`) integrates with the **DMS Web System** (`/Users/admin/Downloads/DMSV1`).

Both systems share the same backend API and follow the same authentication and multi-tenant patterns.

---

## Architecture Overview

```
┌─────────────────────┐         ┌─────────────────────┐
│   DMS Web App       │         │   SFA Mobile App    │
│   (React/TS)        │         │   (Flutter)         │
└──────────┬──────────┘         └──────────┬──────────┘
           │                               │
           │  Same API Endpoints           │
           │  Same Auth Mechanism          │
           │  Same Multi-tenant Headers   │
           │                               │
           └───────────────┬───────────────┘
                           │
                  ┌────────▼────────┐
                  │  Backend API    │
                  │  (Shared)       │
                  └─────────────────┘
```

---

## API Configuration

### DMS Web System (`DMSV1`)

**Location**: `src/services/api.ts`

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
```

**Headers**:
- `Authorization: Bearer {token}` (from localStorage)
- `X-Organization-Id: {orgId}` (from TenantContext)

### SFA Mobile App (`SFA_Mobile`)

**Location**: `lib/core/constants/app_constants.dart`

**Current**:
```dart
static const String baseUrl = 'https://api.example.com';
static const String apiVersion = '/api/v1';
```

**Should be updated to match DMS backend**:
```dart
static const String baseUrl = 'https://your-dms-backend.com'; // Same as DMS
static const String apiVersion = '/api/v1'; // Or match DMS version
```

**Headers** (already implemented in `api_client.dart`):
- `Authorization: Bearer {token}` (from SharedPreferences)
- `X-Organization-Id: {orgId}` (from SharedPreferences)

---

## API Endpoint Mapping

### Authentication Endpoints

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `AuthService.login()` | `api.post('/auth/login')` | `/auth/login` | POST |
| `AuthService.loginWithOTP()` | `api.post('/auth/otp-login')` | `/auth/otp-login` | POST |

**Request Format** (both systems):
```json
{
  "username": "string",
  "password": "string"
}
```

**Response Format** (both systems):
```json
{
  "token": "string",
  "refreshToken": "string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "organizationId": "string",
    "role": "string"
  }
}
```

---

### DMS Master Data (Read-Only)

These endpoints are consumed by SFA Mobile from DMS:

| Mobile Service | DMS Web Service | Endpoint | Method | Purpose |
|---------------|-----------------|----------|--------|---------|
| `CustomerService.getCustomers()` | `getRetailers()` | `/dms/retailers` | GET | Get retailers/customers |
| `CustomerService.getCustomerById()` | `getRetailerById()` | `/dms/retailers/:id` | GET | Get customer details |
| - | `getSalesChannels()` | `/dms/sales-channels` | GET | Get sales channels |
| - | `getSFAUsers()` | `/dms/users/sfa` | GET | Get SFA users |
| - | `getProducts()` | `/dms/products` | GET | Get products |
| - | `getSKUsByProduct()` | `/dms/products/:id/skus` | GET | Get SKUs for product |
| - | `getSKUPrice()` | `/dms/skus/:id/price` | GET | Get SKU price |
| - | `getPriceLists()` | `/dms/price-lists` | GET | Get price lists |
| - | `getTargets()` | `/dms/targets` | GET | Get targets |
| - | `getCustomerCreditStatus()` | `/dms/customers/:id/credit-status` | GET | Check credit status |
| - | `checkDuplicateOrder()` | `/dms/orders/check-duplicate` | POST | Check duplicate order |

**Note**: Mobile app should add services for products, SKUs, prices if not already present.

---

### SFA-Specific Endpoints

These endpoints are used by both web and mobile:

#### Visit Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `VisitService.createVisit()` | `createVisit()` | `/sfa/visits` | POST |
| `VisitService.checkInVisit()` | `checkInVisit()` | `/sfa/visits/:id/check-in` | POST |
| `VisitService.checkOutVisit()` | `checkOutVisit()` | `/sfa/visits/:id/check-out` | POST |
| `VisitService.getVisits()` | `getVisits()` | `/sfa/visits` | GET |

**Check-in Request**:
```json
{
  "gpsCoordinates": {
    "latitude": 19.0760,
    "longitude": 72.8777
  },
  "visitPurpose": "string",
  "photos": ["base64_or_url"]
}
```

#### Lead Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `LeadService.createLead()` | `createLead()` | `/sfa/leads` | POST |
| `LeadService.updateLeadStage()` | `updateLeadStage()` | `/sfa/leads/:id/stage` | PATCH |
| `LeadService.convertLeadToCustomer()` | `convertLeadToCustomer()` | `/sfa/leads/:id/convert-to-customer` | POST |
| `LeadService.getLeads()` | `getLeads()` | `/sfa/leads` | GET |

#### Activity Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `ActivityService.createActivity()` | `createActivity()` | `/sfa/activities` | POST |
| `ActivityService.updateActivityStatus()` | `updateActivityStatus()` | `/sfa/activities/:id/status` | PATCH |
| `ActivityService.getActivities()` | `getActivities()` | `/sfa/activities` | GET |

#### Order Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `OrderService.createOrder()` | `createFieldOrder()` | `/sfa/field-orders` | POST |
| `OrderService.submitOrderToDMS()` | `submitFieldOrderToDMS()` | `/sfa/field-orders/:id/submit-to-dms` | POST |
| `OrderService.getOrders()` | `getFieldOrders()` | `/sfa/field-orders` | GET |

#### Route Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| - | `createRoute()` | `/sfa/routes` | POST |
| - | `getRoutes()` | `/sfa/routes` | GET |
| - | `updateRoute()` | `/sfa/routes/:id` | PUT |
| - | `deleteRoute()` | `/sfa/routes/:id` | DELETE |
| - | `bulkUploadRoutes()` | `/sfa/routes/bulk-upload` | POST |
| - | `assignRouteToSFA()` | `/sfa/route-assignments` | POST |
| - | `getRouteAssignments()` | `/sfa/route-assignments` | GET |

**Note**: Route management is primarily web-based, but mobile may need to fetch assigned routes.

#### Content Management

| Mobile Service | DMS Web Service | Endpoint | Method |
|---------------|-----------------|----------|--------|
| `ContentService.getAnnouncements()` | - | `/sfa/announcements` | GET |
| `ContentService.getBrochures()` | - | `/sfa/brochures` | GET |

---

## Data Models Alignment

### Customer/Retailer Model

**DMS Web** (`types/index.ts`):
```typescript
interface Retailer {
  id: string;
  name: string;
  code?: string;
  type: string;
  mobile: string;
  email?: string;
  address: Address;
  // ...
}
```

**SFA Mobile** (`lib/data/models/customer_model.dart`):
```dart
class CustomerModel {
  final String id;
  final String name;
  final String? code;
  final String type;
  final String mobile;
  final String? email;
  // ...
}
```

**Action**: Ensure both models match the API response structure.

---

### Visit Model

**DMS Web** (`types/index.ts`):
```typescript
interface Visit {
  id: string;
  retailerId: string;
  plannedTime: string;
  checkInTime?: string;
  checkOutTime?: string;
  gpsCoordinates?: { latitude: number; longitude: number };
  visitPurpose: string;
  status: 'pending' | 'in-progress' | 'completed';
  // ...
}
```

**SFA Mobile** (`lib/data/models/visit_model.dart`):
```dart
class VisitModel {
  final String id;
  final String retailerId;
  final DateTime plannedTime;
  final DateTime? checkInTime;
  final DateTime? checkOutTime;
  final Location? gpsCoordinates;
  final String visitPurpose;
  final VisitStatus status;
  // ...
}
```

**Action**: Ensure date/time formats are consistent (ISO 8601 recommended).

---

## Authentication Flow

### Both Systems Use:

1. **Login** → Get token + user data
2. **Store token** → Local storage (web) / SharedPreferences (mobile)
3. **Add token to headers** → `Authorization: Bearer {token}`
4. **Add organization ID** → `X-Organization-Id: {orgId}`
5. **Handle 401** → Clear token, redirect to login

### Token Refresh

**DMS Web**: Currently not implemented (needs refresh token endpoint)

**SFA Mobile**: Has `refreshTokenKey` constant but needs implementation

**Action**: Implement token refresh mechanism in both systems.

---

## Multi-Tenant Isolation

Both systems use the same pattern:

1. User logs in → Gets `organizationId` in user data
2. Store `organizationId` → Local storage / SharedPreferences
3. Add to all API requests → `X-Organization-Id` header
4. Backend filters data by organization

**DMS Web**: `src/services/api.ts` - `getCurrentOrganizationId()`

**SFA Mobile**: `lib/core/network/api_client.dart` - Reads from SharedPreferences

---

## Offline Support (Mobile-Specific)

SFA Mobile has offline support using **Hive**:

- **Local Storage**: Customers, Visits, Leads, Activities, Orders
- **Sync Queue**: Queued operations when offline
- **Auto Sync**: Syncs when connectivity restored

**DMS Web**: No offline support (web-based, always online)

**Action**: Ensure sync queue operations match API endpoints.

---

## File Upload

### Photo Upload (Visits)

**DMS Web**: Uses base64 or URL (mock)

**SFA Mobile**: Has `uploadFile()` method in `ApiClient`

**Endpoint**: `/sfa/visits/:id/photos` (POST)

**Format**: Multipart form data

---

## Integration Checklist

### Phase 1: Configuration
- [ ] Update `app_constants.dart` with correct `baseUrl`
- [ ] Verify `apiVersion` matches backend
- [ ] Test authentication endpoints
- [ ] Verify token storage and retrieval

### Phase 2: Master Data Integration
- [ ] Replace mock `CustomerService` with real API calls
- [ ] Add `ProductService` for DMS products
- [ ] Add `SKUService` for SKU data
- [ ] Add `PriceService` for pricing
- [ ] Test data fetching and caching

### Phase 3: SFA Operations
- [ ] Replace mock `VisitService` with real API calls
- [ ] Replace mock `LeadService` with real API calls
- [ ] Replace mock `ActivityService` with real API calls
- [ ] Replace mock `OrderService` with real API calls
- [ ] Test all CRUD operations

### Phase 4: Offline Sync
- [ ] Implement sync queue for offline operations
- [ ] Test offline creation and sync
- [ ] Test conflict resolution
- [ ] Test sync retry mechanism

### Phase 5: Advanced Features
- [ ] Implement GPS/geo-fence validation
- [ ] Implement photo upload
- [ ] Implement push notifications
- [ ] Test multi-tenant isolation
- [ ] Test error handling

---

## Environment Variables

### DMS Web (`.env`)
```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

### SFA Mobile

**Option 1**: Hardcode in `app_constants.dart` (current)
```dart
static const String baseUrl = 'https://api.yourdomain.com';
```

**Option 2**: Use build configuration (recommended for production)
- Android: `android/app/build.gradle.kts` - BuildConfig
- iOS: `ios/Runner/Info.plist` - Configuration

---

## Error Handling

Both systems should handle:

1. **401 Unauthorized** → Clear token, redirect to login
2. **403 Forbidden** → Show access denied message
3. **404 Not Found** → Show not found message
4. **500 Server Error** → Show generic error, log details
5. **Network Error** → Show offline message (mobile), retry (web)

**DMS Web**: `src/services/api.ts` - Response interceptor

**SFA Mobile**: `lib/core/network/api_client.dart` - `_handleError()`

---

## Testing Strategy

### 1. API Endpoint Testing
- Test all endpoints with Postman/Insomnia
- Verify request/response formats match
- Test authentication and authorization

### 2. Integration Testing
- Test mobile app with real backend
- Test web app with real backend
- Verify data consistency between systems

### 3. Multi-Tenant Testing
- Test with multiple organizations
- Verify data isolation
- Test organization switching

### 4. Offline Testing (Mobile)
- Test offline operations
- Test sync queue
- Test conflict resolution

---

## Next Steps

1. **Backend API Development**: Ensure all endpoints are implemented
2. **API Documentation**: Create Swagger/OpenAPI docs
3. **Mobile App Updates**: Replace all mock services with real API calls
4. **Testing**: Comprehensive integration testing
5. **Deployment**: Deploy backend, update mobile app config, release

---

## Key Files Reference

### DMS Web System
- `src/services/api.ts` - Base API client
- `src/services/dmsApi.ts` - DMS master data
- `src/services/sfaApi.ts` - SFA operations
- `src/types/index.ts` - Type definitions

### SFA Mobile App
- `lib/core/network/api_client.dart` - API client
- `lib/core/constants/app_constants.dart` - Configuration
- `lib/data/services/*.dart` - Service implementations
- `lib/data/models/*.dart` - Data models

---

## Support & Documentation

- **DMS Web API**: See `src/services/` for API function definitions
- **Mobile Integration Guide**: See `SFA_Mobile/INTEGRATION_GUIDE.md`
- **API Endpoints**: See `SFA_Mobile/INTEGRATION_GUIDE.md` for endpoint mapping

---

**Last Updated**: Based on current codebase structure
**Status**: Ready for integration once backend APIs are available
