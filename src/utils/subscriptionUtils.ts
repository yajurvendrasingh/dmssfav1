import { Organization } from '../types';

/**
 * Check if organization has reached user limit
 */
export const hasReachedUserLimit = (organization: Organization | null): boolean => {
  if (!organization) return true;
  return organization.activeUsers >= organization.subscriptionPlan.maxUsers;
};

/**
 * Check if organization has access to a specific module
 */
export const hasModuleAccess = (organization: Organization | null, module: string): boolean => {
  if (!organization) return false;
  const modules = organization.subscriptionPlan.modules;
  return modules.includes('all') || modules.includes(module);
};

/**
 * Check if subscription is active and not expired
 */
export const isSubscriptionActive = (organization: Organization | null): boolean => {
  if (!organization) return false;
  
  const now = new Date();
  const startDate = new Date(organization.subscriptionPlan.startDate);
  const endDate = new Date(organization.subscriptionPlan.endDate);
  
  return (
    organization.subscriptionPlan.status === 'active' &&
    now >= startDate &&
    now <= endDate
  );
};

/**
 * Check if subscription is expired
 */
export const isSubscriptionExpired = (organization: Organization | null): boolean => {
  if (!organization) return true;
  const now = new Date();
  const endDate = new Date(organization.subscriptionPlan.endDate);
  return now > endDate;
};

/**
 * Get remaining user slots
 */
export const getRemainingUserSlots = (organization: Organization | null): number => {
  if (!organization) return 0;
  return Math.max(0, organization.subscriptionPlan.maxUsers - organization.activeUsers);
};

/**
 * Check if organization can create a new user
 */
export const canCreateUser = (organization: Organization | null): { allowed: boolean; reason?: string } => {
  if (!organization) {
    return { allowed: false, reason: 'No organization found' };
  }
  
  if (!isSubscriptionActive(organization)) {
    return { allowed: false, reason: 'Subscription is not active or has expired' };
  }
  
  if (hasReachedUserLimit(organization)) {
    return { 
      allowed: false, 
      reason: `User limit reached (${organization.subscriptionPlan.maxUsers} users). Please upgrade your plan.` 
    };
  }
  
  return { allowed: true };
};

/**
 * Get accessible modules for organization
 */
export const getAccessibleModules = (organization: Organization | null): string[] => {
  if (!organization) return [];
  const modules = organization.subscriptionPlan.modules;
  if (modules.includes('all')) {
    return ['all']; // Return all modules
  }
  return modules;
};

