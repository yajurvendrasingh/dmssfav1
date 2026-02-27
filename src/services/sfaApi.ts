/**
 * SFA API Service Layer
 * 
 * This service handles SFA-specific data operations:
 * - Leads, Visits, Activities
 * - Field Orders (submitted to DMS)
 * - Lead-to-Customer conversion requests
 */

import api from './api';

export interface Lead {
  id: string;
  prospect: string;
  product: string;
  expectedValue: number;
  stage: 'New' | 'Qualified' | 'In Discussion' | 'Negotiation' | 'Won' | 'Lost';
  probability: number;
  expectedClosureDate: string;
  owner: string;
  description?: string;
  lossReason?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Visit {
  id: string;
  retailerId: string;
  retailerName: string;
  plannedTime: string;
  checkInTime?: string;
  checkOutTime?: string;
  gpsCoordinates?: {
    latitude: number;
    longitude: number;
  };
  visitPurpose: string;
  isGeoException?: boolean;
  geoExceptionReason?: string;
  visitOutcome?: string;
  nextAction?: string;
  notes?: string;
  photos?: string[];
  status: 'pending' | 'in-progress' | 'completed';
  organizationId: string;
}

export interface Activity {
  id: string;
  type: 'Call' | 'Meeting' | 'Demo' | 'Reminder' | 'Visit Follow-up';
  subject: string;
  relatedTo: string;
  dueDate: string;
  dueTime: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'Completed' | 'Overdue';
  description?: string;
  closureRemarks?: string;
  owner: string;
  organizationId: string;
  createdAt: string;
  completedAt?: string;
}

export interface FieldOrder {
  id: string;
  customerId: string;
  orderDate: string;
  items: Array<{
    productId: string;
    skuId: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  totalAmount: number;
  remarks?: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Delivered';
  dmsOrderId?: string; // Reference to DMS order after submission
  organizationId: string;
  createdAt: string;
}

/**
 * Lead Management APIs
 */
export const createLead = async (leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>): Promise<Lead> => {
  const response = await api.post('/sfa/leads', leadData);
  return response.data;
};

export const updateLeadStage = async (leadId: string, stage: Lead['stage'], lossReason?: string): Promise<Lead> => {
  const response = await api.patch(`/sfa/leads/${leadId}/stage`, { stage, lossReason });
  return response.data;
};

export const getLeads = async (filters?: {
  owner?: string;
  stage?: Lead['stage'];
  product?: string;
}): Promise<Lead[]> => {
  const response = await api.get('/sfa/leads', { params: filters });
  return response.data;
};

/**
 * Visit Management APIs
 */
export const createVisit = async (visitData: Omit<Visit, 'id' | 'status'>): Promise<Visit> => {
  const response = await api.post('/sfa/visits', visitData);
  return response.data;
};

export const checkInVisit = async (visitId: string, checkInData: {
  gpsCoordinates: { latitude: number; longitude: number };
  visitPurpose: string;
  isGeoException?: boolean;
  geoExceptionReason?: string;
  notes?: string;
  photos?: string[];
}): Promise<Visit> => {
  const response = await api.post(`/sfa/visits/${visitId}/check-in`, checkInData);
  return response.data;
};

export const checkOutVisit = async (visitId: string, checkOutData: {
  gpsCoordinates: { latitude: number; longitude: number };
  visitOutcome: string;
  nextAction: string;
  remarks?: string;
}): Promise<Visit> => {
  const response = await api.post(`/sfa/visits/${visitId}/check-out`, checkOutData);
  return response.data;
};

export const getVisits = async (filters?: {
  retailerId?: string;
  status?: Visit['status'];
  dateFrom?: string;
  dateTo?: string;
}): Promise<Visit[]> => {
  const response = await api.get('/sfa/visits', { params: filters });
  return response.data;
};

/**
 * Activity Management APIs
 */
export const createActivity = async (activityData: Omit<Activity, 'id' | 'createdAt' | 'status'>): Promise<Activity> => {
  const response = await api.post('/sfa/activities', activityData);
  return response.data;
};

export const updateActivityStatus = async (activityId: string, status: Activity['status'], closureRemarks?: string): Promise<Activity> => {
  const response = await api.patch(`/sfa/activities/${activityId}/status`, { status, closureRemarks });
  return response.data;
};

export const getActivities = async (filters?: {
  owner?: string;
  type?: Activity['type'];
  status?: Activity['status'];
  dueDateFrom?: string;
  dueDateTo?: string;
}): Promise<Activity[]> => {
  const response = await api.get('/sfa/activities', { params: filters });
  return response.data;
};

/**
 * Field Order APIs
 */
export const createFieldOrder = async (orderData: Omit<FieldOrder, 'id' | 'status' | 'createdAt' | 'dmsOrderId' | 'organizationId'>): Promise<FieldOrder> => {
  const response = await api.post('/sfa/field-orders', orderData);
  return response.data;
};

export const submitFieldOrderToDMS = async (orderId: string): Promise<{ 
  success: boolean; 
  dmsOrderId?: string; 
  message?: string;
}> => {
  const response = await api.post(`/sfa/field-orders/${orderId}/submit-to-dms`);
  return response.data;
};

export const getFieldOrders = async (filters?: {
  customerId?: string;
  status?: FieldOrder['status'];
  dateFrom?: string;
  dateTo?: string;
}): Promise<FieldOrder[]> => {
  const response = await api.get('/sfa/field-orders', { params: filters });
  return response.data;
};

/**
 * Lead-to-Customer Conversion API
 */
export const convertLeadToCustomer = async (leadId: string, customerData: {
  name: string;
  code?: string;
  email?: string;
  mobile?: string;
  address?: string;
  country?: string;
  state?: string;
  city?: string;
  pinCode?: string;
  gstNo?: string;
  bankName?: string;
  accountHolderName?: string;
  bankAccountNumber?: string;
  branchLocation?: string;
  ifscCode?: string;
}): Promise<{
  success: boolean;
  customerId?: string;
  customerCode?: string;
  message?: string;
}> => {
  const response = await api.post(`/sfa/leads/${leadId}/convert-to-customer`, customerData);
  return response.data;
};

/**
 * Create Customer API (creates Sales Channel in DMS)
 */
export const createCustomer = async (customerData: {
  name: string;
  code?: string;
  salesChannelType: string;
  email?: string;
  mobile: string;
  address?: string;
  country: string;
  state: string;
  city: string;
  pinCode: string;
  gstNo?: string;
  bankName?: string;
  accountHolderName?: string;
  bankAccountNumber?: string;
  branchLocation?: string;
  ifscCode?: string;
}): Promise<{
  success: boolean;
  customerId?: string;
  customerCode?: string;
  message?: string;
}> => {
  const response = await api.post('/sfa/customers', customerData);
  return response.data;
};

/**
 * Route Management APIs
 */
export interface Route {
  id: string;
  name: string;
  code?: string;
  description?: string;
  sfaUserId?: string; // Optional: SFA user this route is intended for
  sfaUserName?: string;
  retailerIds: string[];
  retailerNames?: string[];
  organizationId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface RouteAssignment {
  id: string;
  routeId: string;
  routeName: string;
  sfaUserId: string;
  sfaUserName: string;
  assignedDate: string;
  status: 'assigned' | 'in-progress' | 'completed';
  organizationId: string;
  createdAt: string;
}

export const createRoute = async (routeData: Omit<Route, 'id' | 'organizationId' | 'createdAt' | 'updatedAt'>): Promise<Route> => {
  const response = await api.post('/sfa/routes', routeData);
  return response.data;
};

export const getRoutes = async (): Promise<Route[]> => {
  const response = await api.get('/sfa/routes');
  return response.data;
};

export const getRouteById = async (routeId: string): Promise<Route> => {
  const response = await api.get(`/sfa/routes/${routeId}`);
  return response.data;
};

export const updateRoute = async (routeId: string, routeData: Partial<Route>): Promise<Route> => {
  const response = await api.put(`/sfa/routes/${routeId}`, routeData);
  return response.data;
};

export const deleteRoute = async (routeId: string): Promise<void> => {
  await api.delete(`/sfa/routes/${routeId}`);
};

export const bulkUploadRoutes = async (file: File): Promise<{ success: boolean; message: string; created: number; errors: string[] }> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/sfa/routes/bulk-upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const assignRouteToSFA = async (assignmentData: Omit<RouteAssignment, 'id' | 'organizationId' | 'createdAt' | 'status'>): Promise<RouteAssignment> => {
  const response = await api.post('/sfa/route-assignments', assignmentData);
  return response.data;
};

export const getRouteAssignments = async (filters?: {
  sfaUserId?: string;
  date?: string;
  routeId?: string;
}): Promise<RouteAssignment[]> => {
  const params = filters || {};
  const response = await api.get('/sfa/route-assignments', { params });
  return response.data;
};

export const deleteRouteAssignment = async (assignmentId: string): Promise<void> => {
  await api.delete(`/sfa/route-assignments/${assignmentId}`);
};
