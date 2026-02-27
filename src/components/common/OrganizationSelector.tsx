import { useState, useEffect } from 'react';
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Typography,
  SelectChangeEvent,
  CircularProgress,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { useTenant } from '../../context/TenantContext';
import { Organization } from '../../types';

/**
 * OrganizationSelector - Allows super admin to switch between organizations
 * 
 * Usage: Place in header/navbar for super admin users
 */
const OrganizationSelector = () => {
  const { isSuperAdmin } = useAuth();
  const { currentOrganization, switchOrganization, isLoading } = useTenant();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(false);

  // Only show for super admin users
  if (!isSuperAdmin) {
    return null;
  }

  useEffect(() => {
    // TODO: Replace with actual API call
    // Fetch list of organizations for super admin
    const fetchOrganizations = async () => {
      setLoading(true);
      try {
        // const response = await api.get('/organizations');
        // setOrganizations(response.data);
        
        // Mock data for now
        const mockOrgs: Organization[] = [
          {
            id: 'org-1',
            name: 'Demo Organization',
            code: 'DEMO',
            email: 'demo@example.com',
            mobile: '1234567890',
            subscriptionPlan: {
              id: 'plan-1',
              name: 'Enterprise',
              maxUsers: 100,
              modules: ['all'],
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
              status: 'active',
            },
            settings: {
              timezone: 'Asia/Kolkata',
              currency: 'INR',
              dateFormat: 'DD/MM/YYYY',
              language: 'en',
              features: ['all'],
            },
            status: 'active',
            totalUsers: 10,
            activeUsers: 8,
            createdAt: new Date().toISOString(),
          },
        ];
        setOrganizations(mockOrgs);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch organizations:', error);
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  const handleChange = async (event: SelectChangeEvent<string>) => {
    const orgId = event.target.value;
    await switchOrganization(orgId);
    
    // Update current organization in the list
    const selectedOrg = organizations.find(org => org.id === orgId);
    if (selectedOrg) {
      // This will be handled by TenantContext, but we can also update here if needed
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <CircularProgress size={16} />
        <Typography variant="body2" color="text.secondary">
          Loading...
        </Typography>
      </Box>
    );
  }

  return (
    <FormControl size="small" sx={{ minWidth: 200 }}>
      <Select
        value={currentOrganization?.id || ''}
        onChange={handleChange}
        displayEmpty
        disabled={isLoading}
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.1)',
          color: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.3)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.5)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.7)',
          },
          '& .MuiSelect-icon': {
            color: '#ffffff',
          },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              mt: 1,
              maxHeight: 300,
            },
          },
        }}
      >
        <MenuItem value="" disabled>
          <Typography variant="body2" color="text.secondary">
            Select Organization
          </Typography>
        </MenuItem>
        {organizations.map((org) => (
          <MenuItem key={org.id} value={org.id}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {org.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {org.code} • {org.activeUsers}/{org.subscriptionPlan.maxUsers} users
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default OrganizationSelector;

