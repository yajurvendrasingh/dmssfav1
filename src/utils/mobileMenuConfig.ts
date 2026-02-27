/**
 * Mobile App Menu Configuration
 * Defines menu/module structure for SFA Mobile App
 * Based on actual screens in /Users/admin/Downloads/SFA_Mobile
 */

export interface MobileMenuConfigItem {
  id: string;
  title: string;
  path: string;
  children?: MobileMenuConfigItem[];
}

/**
 * SFA Mobile App Menu Configuration
 * Aligned with actual Flutter app screens
 */
export const mobileMenuConfig: MobileMenuConfigItem[] = [
  {
    id: 'mobile-home',
    title: 'Home / Dashboard',
    path: '/home',
  },
  {
    id: 'mobile-customers',
    title: 'Customers',
    path: '/customers',
    children: [
      {
        id: 'mobile-customers-list',
        title: 'Customer List',
        path: '/customers',
      },
      {
        id: 'mobile-customers-detail',
        title: 'Customer Detail',
        path: '/customer/:id',
      },
    ],
  },
  {
    id: 'mobile-visits',
    title: 'Visits',
    path: '/visits',
    children: [
      {
        id: 'mobile-visits-plan',
        title: 'Visit Plan',
        path: '/visits/plan',
      },
      {
        id: 'mobile-visits-execution',
        title: 'Visit Execution',
        path: '/visits/execution/:id',
      },
      {
        id: 'mobile-visits-check-in',
        title: 'Visit Check-in',
        path: '/visits/check-in/:id',
      },
      {
        id: 'mobile-visits-check-out',
        title: 'Visit Check-out',
        path: '/visits/check-out/:id',
      },
      {
        id: 'mobile-visits-history',
        title: 'Visit History',
        path: '/visits/history',
      },
      {
        id: 'mobile-visits-beat-plan',
        title: 'Beat Plan',
        path: '/beat-plan/detail',
      },
      {
        id: 'mobile-visits-beat-plan-check-in',
        title: 'Beat Plan Check-in',
        path: '/beat-plan/check-in',
      },
      {
        id: 'mobile-visits-plan-visit',
        title: 'Plan Visit',
        path: '/plan-visit',
      },
      {
        id: 'mobile-visits-check-in-out',
        title: 'Check-in/Check-out',
        path: '/check-in-out',
      },
    ],
  },
  {
    id: 'mobile-leads',
    title: 'Leads',
    path: '/leads',
    children: [
      {
        id: 'mobile-leads-list',
        title: 'Lead List',
        path: '/leads',
      },
      {
        id: 'mobile-leads-detail',
        title: 'Lead Detail',
        path: '/leads/:id',
      },
      {
        id: 'mobile-leads-create',
        title: 'Create Lead',
        path: '/leads/create',
      },
      {
        id: 'mobile-leads-convert',
        title: 'Convert Lead',
        path: '/leads/convert/:id',
      },
    ],
  },
  {
    id: 'mobile-activities',
    title: 'Activities / Follow-ups',
    path: '/activities',
    children: [
      {
        id: 'mobile-activities-list',
        title: 'Activity List',
        path: '/activities',
      },
      {
        id: 'mobile-activities-detail',
        title: 'Activity Detail',
        path: '/activities/:id',
      },
      {
        id: 'mobile-activities-create',
        title: 'Create Activity',
        path: '/activities/create',
      },
    ],
  },
  {
    id: 'mobile-orders',
    title: 'Field Orders',
    path: '/orders',
    children: [
      {
        id: 'mobile-orders-list',
        title: 'Order List',
        path: '/orders',
      },
      {
        id: 'mobile-orders-detail',
        title: 'Order Detail',
        path: '/orders/:id',
      },
      {
        id: 'mobile-orders-create',
        title: 'Create Order',
        path: '/orders/create',
      },
    ],
  },
  {
    id: 'mobile-content',
    title: 'Content Center',
    path: '/content',
  },
  {
    id: 'mobile-announcements',
    title: 'Announcements',
    path: '/announcements',
    children: [
      {
        id: 'mobile-announcements-detail',
        title: 'Announcement Detail',
        path: '/announcements/:id',
      },
    ],
  },
  {
    id: 'mobile-notifications',
    title: 'Notifications',
    path: '/notifications',
  },
  {
    id: 'mobile-attendance',
    title: 'Attendance',
    path: '/attendance',
  },
  {
    id: 'mobile-profile',
    title: 'Profile',
    path: '/profile',
  },
  {
    id: 'mobile-settings',
    title: 'Settings',
    path: '/settings',
  },
  {
    id: 'mobile-diagnostics',
    title: 'Diagnostics',
    path: '/diagnostics',
  },
];

/**
 * Get all menu IDs from a menu tree
 */
export const getAllMobileMenuIds = (items: MobileMenuConfigItem[]): string[] => {
  const ids: string[] = [];
  items.forEach((item) => {
    ids.push(item.id);
    if (item.children) {
      ids.push(...getAllMobileMenuIds(item.children));
    }
  });
  return ids;
};
