/**
 * Menu Configuration Utility
 * Defines menu structure for DMS and SFA products
 */

export interface MenuConfigItem {
  id: string;
  title: string;
  path: string;
  product?: 'DMS' | 'SFA';
  children?: MenuConfigItem[];
}

/**
 * DMS Menu Configuration
 */
export const dmsMenuConfig: MenuConfigItem[] = [
  {
    id: 'dms-dashboard',
    title: 'Dashboard',
    path: '/dashboard',
    product: 'DMS',
  },
  {
    id: 'dms-transactions',
    title: 'Transactions',
    path: '/transactions/primary-sale',
    product: 'DMS',
  },
  {
    id: 'dms-transaction-returns',
    title: 'Transaction Returns',
    path: '/returns/primary',
    product: 'DMS',
  },
  {
    id: 'dms-orders',
    title: 'Orders',
    path: '/orders/place',
    product: 'DMS',
  },
  {
    id: 'dms-inventory',
    title: 'Inventory',
    path: '/inventory/adjustment',
    product: 'DMS',
  },
  {
    id: 'dms-target',
    title: 'Target',
    path: '/target',
    product: 'DMS',
  },
  {
    id: 'dms-scheme',
    title: 'Scheme',
    path: '/scheme',
    product: 'DMS',
  },
  {
    id: 'dms-reports',
    title: 'Reports',
    path: '/reports',
    product: 'DMS',
  },
  {
    id: 'dms-settings',
    title: 'Settings',
    path: '/settings',
    product: 'DMS',
  },
];

/**
 * SFA Menu Configuration
 */
export const sfaMenuConfig: MenuConfigItem[] = [
  {
    id: 'sfa-dashboard',
    title: 'Dashboard',
    path: '/sfa/dashboard',
    product: 'SFA',
  },
  {
    id: 'sfa-visits',
    title: 'Visits',
    path: '/sfa/visits',
    product: 'SFA',
    children: [
      {
        id: 'sfa-visits-planning',
        title: 'Visit Planning',
        path: '/sfa/visits/planning',
        product: 'SFA',
      },
      {
        id: 'sfa-visits-execution',
        title: 'Visit Execution',
        path: '/sfa/visits/execution',
        product: 'SFA',
      },
      {
        id: 'sfa-visits-history',
        title: 'Visit History',
        path: '/sfa/visits/history',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-leads',
    title: 'Leads',
    path: '/sfa/leads',
    product: 'SFA',
    children: [
      {
        id: 'sfa-leads-my',
        title: 'My Leads',
        path: '/sfa/leads/my-leads',
        product: 'SFA',
      },
      {
        id: 'sfa-leads-team',
        title: 'Team Leads',
        path: '/sfa/leads/team-leads',
        product: 'SFA',
      },
      {
        id: 'sfa-leads-funnel',
        title: 'Lead Funnel',
        path: '/sfa/leads/funnel',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-customers',
    title: 'Customers',
    path: '/sfa/customers',
    product: 'SFA',
    children: [
      {
        id: 'sfa-customers-my',
        title: 'My Customers',
        path: '/sfa/customers/my-customers',
        product: 'SFA',
      },
      {
        id: 'sfa-customers-create',
        title: 'Create Customer',
        path: '/sfa/customers/create',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-follow-ups',
    title: 'Follow-ups',
    path: '/sfa/follow-ups',
    product: 'SFA',
    children: [
      {
        id: 'sfa-follow-ups-my',
        title: 'My Activities',
        path: '/sfa/follow-ups/my-activities',
        product: 'SFA',
      },
      {
        id: 'sfa-follow-ups-team',
        title: 'Team Activities',
        path: '/sfa/follow-ups/team-activities',
        product: 'SFA',
      },
      {
        id: 'sfa-follow-ups-overdue',
        title: 'Overdue Activities',
        path: '/sfa/follow-ups/overdue',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-field-orders',
    title: 'Field Orders',
    path: '/sfa/field-orders',
    product: 'SFA',
    children: [
      {
        id: 'sfa-field-orders-create',
        title: 'Create Order',
        path: '/sfa/field-orders/create',
        product: 'SFA',
      },
      {
        id: 'sfa-field-orders-status',
        title: 'Order Status',
        path: '/sfa/field-orders/status',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-content',
    title: 'Content',
    path: '/sfa/content',
    product: 'SFA',
    children: [
      {
        id: 'sfa-content-brochures',
        title: 'Product Brochures',
        path: '/sfa/content/brochures',
        product: 'SFA',
      },
      {
        id: 'sfa-content-announcements',
        title: 'Announcements',
        path: '/sfa/content/announcements',
        product: 'SFA',
      },
    ],
  },
  {
    id: 'sfa-reports',
    title: 'Reports',
    path: '/sfa/reports',
    product: 'SFA',
    children: [
      {
        id: 'sfa-reports-visit',
        title: 'Visit Report',
        path: '/sfa/reports/visit',
        product: 'SFA',
      },
      {
        id: 'sfa-reports-lead',
        title: 'Lead Report',
        path: '/sfa/reports/lead',
        product: 'SFA',
      },
      {
        id: 'sfa-reports-activity',
        title: 'Activity Report',
        path: '/sfa/reports/activity',
        product: 'SFA',
      },
      {
        id: 'sfa-reports-productivity',
        title: 'Productivity Report',
        path: '/sfa/reports/productivity',
        product: 'SFA',
      },
    ],
  },
];

/**
 * Get menu items based on product selection
 */
export const getMenuItemsByProduct = (product: 'DMS' | 'SFA'): MenuConfigItem[] => {
  if (product === 'DMS') {
    return dmsMenuConfig;
  } else if (product === 'SFA') {
    return sfaMenuConfig;
  }
  return [];
};

/**
 * Get all menu IDs from a menu tree
 */
export const getAllMenuIds = (items: MenuConfigItem[]): string[] => {
  const ids: string[] = [];
  items.forEach((item) => {
    ids.push(item.id);
    if (item.children) {
      ids.push(...getAllMenuIds(item.children));
    }
  });
  return ids;
};
