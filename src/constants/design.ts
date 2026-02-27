/**
 * Design System Constants
 * 
 * Centralized design values to ensure consistency across the application.
 * Changing values here will update all components that use these constants.
 */

export const DESIGN_CONSTANTS = {
  // Border Radius
  borderRadius: {
    small: 1,      // 8px - For cards, inputs
    medium: 2,    // 16px - For larger cards, modals
    large: 3,     // 24px - For special cards, dashboard cards
  },

  // Padding
  padding: {
    card: 2.5,           // 20px - Standard card content padding
    cardLarge: 3,        // 24px - Large card content padding
    cardXLarge: 4,       // 32px - Extra large card content (forms, detailed views)
    page: 2,             // 16px - Page header bottom margin
    section: 1.5,        // 12px - Section spacing
  },

  // Spacing
  spacing: {
    pageHeader: 2,       // 16px - Space below page header
    section: 1.5,        // 12px - Space between sections
    card: 1.5,           // 12px - Space between cards
    grid: 2,             // 16px - Grid spacing
  },

  // Shadows
  shadows: {
    card: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
    cardHover: '0 0.3125rem 0.625rem -0.0625rem rgba(0, 0, 0, 0.12), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.07)',
    cardElevated: '0 0.5rem 0.75rem -0.0625rem rgba(0, 0, 0, 0.15), 0 0.25rem 0.5rem -0.0625rem rgba(0, 0, 0, 0.08)',
  },

  // Colors
  colors: {
    border: '#dee2e6',
    borderLight: '#e9ecef',
    background: '#ffffff',
    backgroundLight: '#f8f9fa',
    textPrimary: '#344767',
    textSecondary: '#8392ab',
    primary: '#5e72e4',
    primaryHover: '#4c63d2',
    divider: '#dee2e6',
  },

  // Typography
  typography: {
    pageTitle: {
      fontWeight: 700,
      fontSize: '1.25rem',
      letterSpacing: '-0.01em',
      mb: 0.25,
    },
    pageSubtitle: {
      fontSize: '0.875rem',
      color: 'text.secondary',
    },
  },

  // Transitions
  transitions: {
    default: 'all 0.15s ease',
    hover: 'all 0.2s ease-in-out',
  },
} as const;
