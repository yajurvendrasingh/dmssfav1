/**
 * DMS API Service Layer
 * 
 * This service provides read-only access to DMS master data for SFA consumption.
 * All endpoints consume data from DMS and are read-only (SFA cannot modify DMS masters).
 */

import api from './api';
import { Retailer, SalesChannel, SKU, Target } from '../types';

// Product type for SFA (from DMS)
interface Product {
  id: string;
  name: string;
  code: string;
  brand?: string;
  category?: string;
}

// PriceList type for SFA (from DMS)
interface PriceList {
  id: string;
  skuId: string;
  price: number;
  effectiveDate: string;
  customerId?: string;
}

/**
 * Get all retailers/customers from DMS (read-only)
 * Used by SFA for customer selection in visits, leads, and orders
 */
export const getRetailers = async (): Promise<Retailer[]> => {
  try {
    const response = await api.get('/dms/retailers');
    return response.data;
  } catch (error) {
    console.error('Error fetching retailers from DMS:', error);
    // Return mock data for now
    return [];
  }
};

/**
 * Get retailer by ID from DMS
 */
export const getRetailerById = async (id: string): Promise<Retailer | null> => {
  try {
    const response = await api.get(`/dms/retailers/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching retailer from DMS:', error);
    return null;
  }
};

/**
 * Get all sales channels from DMS (read-only)
 */
export const getSalesChannels = async (): Promise<SalesChannel[]> => {
  try {
    const response = await api.get('/dms/sales-channels');
    return response.data;
  } catch (error) {
    console.error('Error fetching sales channels from DMS:', error);
    return [];
  }
};

/**
 * Get SFA users (sales force users) from DMS
 * Used for route assignment
 */
export const getSFAUsers = async (): Promise<Array<{ id: string; name: string; email: string; mobile: string; role: string }>> => {
  try {
    const response = await api.get('/dms/users/sfa');
    return response.data;
  } catch (error) {
    console.error('Error fetching SFA users from DMS:', error);
    return [];
  }
};

/**
 * Get all products from DMS (read-only)
 * Used by SFA for product selection in field orders
 */
export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get('/dms/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products from DMS:', error);
    return [];
  }
};

/**
 * Get SKUs for a product from DMS
 */
export const getSKUsByProduct = async (productId: string): Promise<SKU[]> => {
  try {
    const response = await api.get(`/dms/products/${productId}/skus`);
    return response.data;
  } catch (error) {
    console.error('Error fetching SKUs from DMS:', error);
    return [];
  }
};

/**
 * Get price for a SKU from DMS
 * Used by SFA to auto-fetch prices when creating field orders
 */
export const getSKUPrice = async (skuId: string, customerId?: string): Promise<number | null> => {
  try {
    const params = customerId ? { customerId } : {};
    const response = await api.get(`/dms/skus/${skuId}/price`, { params });
    return response.data.price || null;
  } catch (error) {
    console.error('Error fetching SKU price from DMS:', error);
    return null;
  }
};

/**
 * Get price list from DMS
 */
export const getPriceList = async (customerId?: string): Promise<PriceList[]> => {
  try {
    const params = customerId ? { customerId } : {};
    const response = await api.get('/dms/price-lists', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching price list from DMS:', error);
    return [];
  }
};

/**
 * Get targets from DMS (read-only)
 * Used by SFA dashboard to show target vs achievement
 */
export const getTargets = async (userId?: string): Promise<Target[]> => {
  try {
    const params = userId ? { userId } : {};
    const response = await api.get('/dms/targets', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching targets from DMS:', error);
    return [];
  }
};

/**
 * Check customer credit status from DMS (read-only)
 * Used by SFA to show credit flag when creating orders
 */
export const getCustomerCreditStatus = async (customerId: string): Promise<{ 
  creditLimit: number; 
  currentCredit: number; 
  creditAvailable: number;
  creditFlag: 'active' | 'blocked' | 'warning';
}> => {
  try {
    const response = await api.get(`/dms/customers/${customerId}/credit-status`);
    return response.data;
  } catch (error) {
    console.error('Error fetching customer credit status from DMS:', error);
    // Return default values
    return {
      creditLimit: 0,
      currentCredit: 0,
      creditAvailable: 0,
      creditFlag: 'active',
    };
  }
};

/**
 * Check for duplicate orders from DMS
 * Used by SFA to warn about duplicate orders
 */
export const checkDuplicateOrder = async (customerId: string, skuId: string, quantity: number, date: string): Promise<boolean> => {
  try {
    const response = await api.post('/dms/orders/check-duplicate', {
      customerId,
      skuId,
      quantity,
      date,
    });
    return response.data.isDuplicate || false;
  } catch (error) {
    console.error('Error checking duplicate order in DMS:', error);
    return false;
  }
};

