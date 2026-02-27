import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  Alert,
} from '@mui/material';
import { Save, Cancel } from '@mui/icons-material';

const validationSchema = yup.object({
  prospect: yup.string().required('Prospect/Retailer is required'),
  product: yup.string().required('Product is required'),
  expectedValue: yup.number().positive('Expected value must be positive').required('Expected value is required'),
  stage: yup.string().required('Stage is required'),
  probability: yup.number().min(0, 'Probability must be between 0 and 100').max(100, 'Probability must be between 0 and 100').required('Probability is required'),
  expectedClosureDate: yup.string().required('Expected closure date is required'),
  owner: yup.string().required('Owner is required'),
  description: yup.string(),
  lossReason: yup.string().when('stage', {
    is: 'Lost',
    then: (schema) => schema.required('Loss reason is required when stage is Lost'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

const CreateLeadPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock data - will be replaced with DMS API calls
  const retailers = [
    { id: '1', name: 'ABC Retail Store', code: 'RTL-001' },
    { id: '2', name: 'XYZ Trading', code: 'RTL-002' },
  ];

  const products = [
    { id: '1', name: 'Product A', code: 'PRD-001' },
    { id: '2', name: 'Product B', code: 'PRD-002' },
  ];

  const stages = [
    { value: 'New', label: 'New' },
    { value: 'Qualified', label: 'Qualified' },
    { value: 'In Discussion', label: 'In Discussion' },
    { value: 'Negotiation', label: 'Negotiation' },
    { value: 'Won', label: 'Won' },
    { value: 'Lost', label: 'Lost' },
  ];

  const formik = useFormik({
    initialValues: {
      prospect: '',
      product: '',
      expectedValue: '',
      stage: 'New',
      probability: 0,
      expectedClosureDate: '',
      owner: '',
      description: '',
      lossReason: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setError('');
      setSuccess(false);
      setLoading(true);

      try {
        // TODO: Replace with actual API call to SFA backend
        // The backend will handle:
        // 1. Lead creation in SFA database
        // 2. If stage = 'Won', trigger lead-to-customer conversion workflow
        // 3. If stage = 'Lost', validate lossReason is provided
        //
        // const leadData = {
        //   ...values,
        //   expectedValue: parseFloat(values.expectedValue.toString()),
        //   probability: parseFloat(values.probability.toString()),
        //   createdAt: new Date().toISOString(),
        //   // organizationId will be added by API interceptor
        // };
        // await api.post('/sfa/leads', leadData);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // If lead is Won, trigger conversion workflow
        if (values.stage === 'Won') {
          // TODO: Trigger lead-to-customer conversion
          console.log('Lead won - triggering conversion workflow');
        }

        setLoading(false);
        setSuccess(true);
        
        // Redirect after 2 seconds
        setTimeout(() => {
          navigate('/sfa/leads/my-leads');
        }, 2000);
      } catch (err) {
        setLoading(false);
        setError(err instanceof Error ? err.message : 'Failed to create lead');
      }
    },
  });

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Create Lead
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Create a new lead for tracking and conversion
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Lead created successfully! Redirecting...
        </Alert>
      )}

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Prospect / Retailer"
                  name="prospect"
                  value={formik.values.prospect}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.prospect && Boolean(formik.errors.prospect)}
                  helperText={formik.touched.prospect && formik.errors.prospect}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Prospect/Retailer</MenuItem>
                  {retailers.map((retailer) => (
                    <MenuItem key={retailer.id} value={retailer.id}>
                      {retailer.name} ({retailer.code})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Product"
                  name="product"
                  value={formik.values.product}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.product && Boolean(formik.errors.product)}
                  helperText={formik.touched.product && formik.errors.product}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Product</MenuItem>
                  {products.map((product) => (
                    <MenuItem key={product.id} value={product.id}>
                      {product.name} ({product.code})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Expected Value (₹)"
                  name="expectedValue"
                  value={formik.values.expectedValue}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.expectedValue && Boolean(formik.errors.expectedValue)}
                  helperText={formik.touched.expectedValue && formik.errors.expectedValue}
                  required
                  size="small"
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1, color: '#8392ab' }}>₹</Typography>,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Stage"
                  name="stage"
                  value={formik.values.stage}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.stage && Boolean(formik.errors.stage)}
                  helperText={formik.touched.stage && formik.errors.stage}
                  required
                  size="small"
                >
                  {stages.map((stage) => (
                    <MenuItem key={stage.value} value={stage.value}>
                      {stage.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Probability (%)"
                  name="probability"
                  value={formik.values.probability}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.probability && Boolean(formik.errors.probability)}
                  helperText={formik.touched.probability && formik.errors.probability}
                  required
                  size="small"
                  inputProps={{ min: 0, max: 100 }}
                  InputProps={{
                    endAdornment: <Typography sx={{ ml: 1, color: '#8392ab' }}>%</Typography>,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Expected Closure Date"
                  name="expectedClosureDate"
                  value={formik.values.expectedClosureDate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.expectedClosureDate && Boolean(formik.errors.expectedClosureDate)}
                  helperText={formik.touched.expectedClosureDate && formik.errors.expectedClosureDate}
                  required
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Owner"
                  name="owner"
                  value={formik.values.owner}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.owner && Boolean(formik.errors.owner)}
                  helperText={formik.touched.owner && formik.errors.owner}
                  required
                  size="small"
                  placeholder="Enter owner name"
                />
              </Grid>

              {formik.values.stage === 'Lost' && (
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Loss Reason"
                    name="lossReason"
                    value={formik.values.lossReason}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.lossReason && Boolean(formik.errors.lossReason)}
                    helperText={formik.touched.lossReason && formik.errors.lossReason}
                    required
                    size="small"
                    multiline
                    rows={2}
                    placeholder="Enter reason for loss"
                  />
                </Grid>
              )}

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.description && Boolean(formik.errors.description)}
                  helperText={formik.touched.description && formik.errors.description}
                  size="small"
                  multiline
                  rows={4}
                  placeholder="Enter lead description"
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={() => navigate('/sfa/leads/my-leads')}
                    disabled={loading}
                    sx={{ textTransform: 'none' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Save />}
                    disabled={loading}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    {loading ? 'Creating...' : 'Create Lead'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CreateLeadPage;

