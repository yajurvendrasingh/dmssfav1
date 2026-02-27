import { ReactNode } from 'react';
import { Box, Typography, Alert, Button } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { isSubscriptionActive, isSubscriptionExpired } from '../../utils/subscriptionUtils';
import { useNavigate } from 'react-router-dom';

interface SubscriptionGuardProps {
  children: ReactNode;
  module?: string; // Optional module to check access for
}

/**
 * SubscriptionGuard - Protects routes/components based on subscription status
 * 
 * Usage:
 * <SubscriptionGuard module="inventory">
 *   <YourComponent />
 * </SubscriptionGuard>
 */
export const SubscriptionGuard = ({ children, module }: SubscriptionGuardProps) => {
  const { organization } = useAuth();
  const navigate = useNavigate();

  // Check if subscription is active
  if (!isSubscriptionActive(organization)) {
    const isExpired = isSubscriptionExpired(organization);
    
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 2, maxWidth: 600, mx: 'auto' }}>
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            {isExpired ? 'Subscription Expired' : 'Subscription Inactive'}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            {isExpired
              ? 'Your subscription has expired. Please renew your subscription to continue using the service.'
              : 'Your subscription is currently inactive. Please contact support to activate your subscription.'}
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/settings')}
            sx={{ mt: 1 }}
          >
            Go to Settings
          </Button>
        </Alert>
      </Box>
    );
  }

  // If module is specified, check module access
  if (module && organization) {
    const modules = organization.subscriptionPlan.modules;
    const hasAccess = modules.includes('all') || modules.includes(module);
    
    if (!hasAccess) {
      return (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Alert severity="warning" sx={{ mb: 2, maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
              Module Access Restricted
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Your current subscription plan does not include access to the {module} module. 
              Please upgrade your plan to access this feature.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/settings')}
              sx={{ mt: 1 }}
            >
              View Subscription
            </Button>
          </Alert>
        </Box>
      );
    }
  }

  return <>{children}</>;
};

