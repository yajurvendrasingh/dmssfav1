import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Alert,
  Chip,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { canCreateUser, getRemainingUserSlots } from '../../utils/subscriptionUtils';

const validationSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  mobile: yup.string().required('Mobile number is required'),
  username: yup.string().required('Username is required'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
  role: yup.string().required('Role is required'),
  country: yup.string().required('Country is required'),
  state: yup.string().required('State is required'),
  city: yup.string().required('City is required'),
  area: yup.string().required('Area is required'),
});

const AddUserPage = () => {
  const navigate = useNavigate();
  const { organization } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscriptionCheck, setSubscriptionCheck] = useState<{ allowed: boolean; reason?: string } | null>(null);

  // Check subscription limits on mount and when organization changes
  useEffect(() => {
    const check = canCreateUser(organization);
    setSubscriptionCheck(check);
  }, [organization]);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      mobile: '',
      username: '',
      password: '',
      role: '',
      reportingTo: '',
      country: '',
      state: '',
      city: '',
      area: '',
    },
    validationSchema,
    onSubmit: async (_values) => {
      setError('');
      
      // SaaS: Check subscription limits before creating user
      const check = canCreateUser(organization);
      if (!check.allowed) {
        setError(check.reason || 'Cannot create user. Please check your subscription.');
        return;
      }

      setLoading(true);
      
      try {
        // TODO: Replace with actual API call
        // Ensure organizationId is included in the request
        // const userData = {
        //   ...values,
        //   organizationId: organization?.id, // SaaS: Include organization ID
        // };
        
        // await api.post('/users', userData);
        
        // Mock API call
        setTimeout(() => {
          setLoading(false);
          navigate('/users');
        }, 1000);
      } catch (err: any) {
        setError(err.message || 'Failed to create user. Please try again.');
        setLoading(false);
      }
    },
  });

  // Mock data - replace with actual API calls
  const roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'sales', label: 'Sales User' },
    { value: 'finance', label: 'Finance User' },
  ];

  const countries = [
    { value: 'india', label: 'India' },
  ];

  const states = [
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'gujarat', label: 'Gujarat' },
  ];

  const cities = [
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'pune', label: 'Pune' },
  ];

  const areas = [
    { value: 'andheri', label: 'Andheri' },
    { value: 'bandra', label: 'Bandra' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5, letterSpacing: '-0.01em' }}>
          Add User
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create a new user account with appropriate permissions
        </Typography>
      </Box>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          {/* SaaS: Subscription Status Alert */}
          {subscriptionCheck && !subscriptionCheck.allowed && (
            <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
              <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                User Creation Restricted
              </Typography>
              <Typography variant="body2">
                {subscriptionCheck.reason}
              </Typography>
              {organization && (
                <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Current Usage:
                  </Typography>
                  <Chip 
                    label={`${organization.activeUsers} / ${organization.subscriptionPlan.maxUsers} users`}
                    size="small"
                    color={organization.activeUsers >= organization.subscriptionPlan.maxUsers ? 'error' : 'default'}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Remaining: {getRemainingUserSlots(organization)} slots
                  </Typography>
                </Box>
              )}
            </Alert>
          )}

          {subscriptionCheck && subscriptionCheck.allowed && organization && (
            <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2">
                  Remaining user slots: <strong>{getRemainingUserSlots(organization)}</strong>
                </Typography>
                <Chip 
                  label={`${organization.activeUsers} / ${organization.subscriptionPlan.maxUsers} users`}
                  size="small"
                />
              </Box>
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={formik.handleSubmit}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'text.primary' }}>
              Personal Information
            </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="name"
                name="name"
                label="Name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label="Email ID"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="mobile"
                name="mobile"
                label="Mobile Number"
                type="tel"
                value={formik.values.mobile}
                onChange={formik.handleChange}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="username"
                name="username"
                label="Username"
                value={formik.values.username}
                onChange={formik.handleChange}
                error={formik.touched.username && Boolean(formik.errors.username)}
                helperText={formik.touched.username && formik.errors.username}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="password"
                name="password"
                label="Password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
              />
            </Grid>
          </Grid>

            <Typography variant="h6" sx={{ mb: 3, mt: 4, fontWeight: 600, color: 'text.primary' }}>
              Mapping Information
            </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="role"
                name="role"
                label="Role"
                select
                value={formik.values.role}
                onChange={formik.handleChange}
                error={formik.touched.role && Boolean(formik.errors.role)}
                helperText={formik.touched.role && formik.errors.role}
              >
                {roles.map((role) => (
                  <MenuItem key={role.value} value={role.value}>
                    {role.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="reportingTo"
                name="reportingTo"
                label="Reporting To"
                select
                value={formik.values.reportingTo}
                onChange={formik.handleChange}
              >
                <MenuItem value="">None</MenuItem>
                {/* TODO: Load from API */}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="country"
                name="country"
                label="Country"
                select
                value={formik.values.country}
                onChange={formik.handleChange}
                error={formik.touched.country && Boolean(formik.errors.country)}
                helperText={formik.touched.country && formik.errors.country}
              >
                {countries.map((country) => (
                  <MenuItem key={country.value} value={country.value}>
                    {country.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="state"
                name="state"
                label="State"
                select
                value={formik.values.state}
                onChange={formik.handleChange}
                error={formik.touched.state && Boolean(formik.errors.state)}
                helperText={formik.touched.state && formik.errors.state}
              >
                {states.map((state) => (
                  <MenuItem key={state.value} value={state.value}>
                    {state.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="city"
                name="city"
                label="City"
                select
                value={formik.values.city}
                onChange={formik.handleChange}
                error={formik.touched.city && Boolean(formik.errors.city)}
                helperText={formik.touched.city && formik.errors.city}
              >
                {cities.map((city) => (
                  <MenuItem key={city.value} value={city.value}>
                    {city.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="area"
                name="area"
                label="Area"
                select
                value={formik.values.area}
                onChange={formik.handleChange}
                error={formik.touched.area && Boolean(formik.errors.area)}
                helperText={formik.touched.area && formik.errors.area}
              >
                {areas.map((area) => (
                  <MenuItem key={area.value} value={area.value}>
                    {area.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 4 }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/users')}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading || (subscriptionCheck !== null && !subscriptionCheck.allowed)}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                }}
              >
                {loading ? 'Creating...' : 'Create User'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddUserPage;

