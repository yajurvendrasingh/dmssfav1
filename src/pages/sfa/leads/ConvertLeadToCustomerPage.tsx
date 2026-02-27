import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  Alert,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';
import { convertLeadToCustomer } from '../../../services/sfaApi';
import { getRetailers } from '../../../services/dmsApi';

const validationSchema = yup.object({
  name: yup.string().required('Customer name is required'),
  code: yup.string(),
  email: yup.string().email('Invalid email'),
  mobile: yup.string().required('Mobile number is required'),
  country: yup.string().required('Country is required'),
  state: yup.string().required('State is required'),
  city: yup.string().required('City is required'),
  pinCode: yup.string().required('Pin code is required'),
  addressLine1: yup.string().required('Address is required'),
  gstNo: yup.string(),
});

const steps = ['Lead Information', 'Customer Details', 'Confirmation'];

const ConvertLeadToCustomerPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const leadId = params.leadId || '';
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [leadInfo] = useState<any>(null);
  const [existingRetailers, setExistingRetailers] = useState<any[]>([]);

  // Load lead information and existing retailers
  useEffect(() => {
    const loadData = async () => {
      try {
        // TODO: Load lead information from API
        // const lead = await getLeadById(leadId);
        // setLeadInfo(lead);
        
        // Load existing retailers to check for duplicates
        const retailers = await getRetailers();
        setExistingRetailers(retailers);
      } catch (err) {
        setError('Failed to load lead information');
      }
    };
    
    if (leadId) {
      loadData();
    }
  }, [leadId]);

  const formik = useFormik({
    initialValues: {
      name: leadInfo?.prospect || '',
      code: '',
      email: '',
      mobile: '',
      country: '',
      state: '',
      city: '',
      pinCode: '',
      addressLine1: '',
      addressLine2: '',
      gstNo: '',
      bankName: '',
      accountHolderName: '',
      bankAccountNumber: '',
      branchLocation: '',
      ifscCode: '',
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setError('');
      setLoading(true);

      try {
        // Check for duplicate customer
        const duplicate = existingRetailers.find(
          (r) => r.retailerName.toLowerCase() === values.name.toLowerCase() ||
                 r.mobileNumber === values.mobile
        );

        if (duplicate) {
          setError(`A customer with this name or mobile number already exists: ${duplicate.retailerCode}`);
          setLoading(false);
          return;
        }

        // Convert lead to customer
        const result = await convertLeadToCustomer(leadId, {
          name: values.name,
          code: values.code,
          email: values.email,
          mobile: values.mobile,
          address: `${values.addressLine1}${values.addressLine2 ? ', ' + values.addressLine2 : ''}`,
          country: values.country,
          state: values.state,
          city: values.city,
          pinCode: values.pinCode,
          gstNo: values.gstNo,
          bankName: values.bankName,
          accountHolderName: values.accountHolderName,
          bankAccountNumber: values.bankAccountNumber,
          branchLocation: values.branchLocation,
          ifscCode: values.ifscCode,
        });

        if (result.success) {
          setSuccess(true);
          setLoading(false);
          
          // Show success message and redirect
          setTimeout(() => {
            navigate('/sfa/leads/my-leads');
          }, 3000);
        } else {
          setError(result.message || 'Failed to convert lead to customer');
          setLoading(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to convert lead to customer');
        setLoading(false);
      }
    },
  });

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate lead information step
      if (!formik.values.name || !formik.values.mobile) {
        setError('Please fill in all required fields');
        return;
      }
    } else if (activeStep === 1) {
      // Validate customer details step
      formik.validateForm().then((errors) => {
        if (Object.keys(errors).length === 0) {
          setActiveStep(2);
        } else {
          setError('Please fill in all required fields');
        }
      });
      return;
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                Lead Information: {leadInfo?.prospect || 'N/A'} | 
                Expected Value: ₹{leadInfo?.expectedValue?.toLocaleString() || '0'} | 
                Stage: {leadInfo?.stage || 'N/A'}
              </Alert>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && typeof formik.errors.name === 'string' ? formik.errors.name : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Code (Auto-generated if empty)"
                name="code"
                value={formik.values.code}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
                placeholder="Leave empty for auto-generation"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Mobile Number"
                name="mobile"
                value={formik.values.mobile}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && typeof formik.errors.mobile === 'string' ? formik.errors.mobile : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && typeof formik.errors.email === 'string' ? formik.errors.email : ''}
                size="small"
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Country"
                name="country"
                value={formik.values.country}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.country && Boolean(formik.errors.country)}
                helperText={formik.touched.country && typeof formik.errors.country === 'string' ? formik.errors.country : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="State"
                name="state"
                value={formik.values.state}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.state && Boolean(formik.errors.state)}
                helperText={formik.touched.state && typeof formik.errors.state === 'string' ? formik.errors.state : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="City"
                name="city"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.city && Boolean(formik.errors.city)}
                helperText={formik.touched.city && typeof formik.errors.city === 'string' ? formik.errors.city : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Pin Code"
                name="pinCode"
                value={formik.values.pinCode}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.pinCode && Boolean(formik.errors.pinCode)}
                helperText={formik.touched.pinCode && typeof formik.errors.pinCode === 'string' ? formik.errors.pinCode : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address Line 1"
                name="addressLine1"
                value={formik.values.addressLine1}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.addressLine1 && Boolean(formik.errors.addressLine1)}
                helperText={formik.touched.addressLine1 && typeof formik.errors.addressLine1 === 'string' ? formik.errors.addressLine1 : ''}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address Line 2"
                name="addressLine2"
                value={formik.values.addressLine2}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="GST No"
                name="gstNo"
                value={formik.values.gstNo}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.gstNo && Boolean(formik.errors.gstNo)}
                helperText={formik.touched.gstNo && typeof formik.errors.gstNo === 'string' ? formik.errors.gstNo : ''}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Bank Name"
                name="bankName"
                value={formik.values.bankName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Account Holder Name"
                name="accountHolderName"
                value={formik.values.accountHolderName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Bank Account Number"
                name="bankAccountNumber"
                value={formik.values.bankAccountNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Branch Location"
                name="branchLocation"
                value={formik.values.branchLocation}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="IFSC Code"
                name="ifscCode"
                value={formik.values.ifscCode}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                size="small"
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Box>
            <Alert severity="success" sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Ready to Convert Lead to Customer
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Customer Name:</strong> {formik.values.name}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Mobile:</strong> {formik.values.mobile}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Email:</strong> {formik.values.email || 'N/A'}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Address:</strong> {formik.values.addressLine1}, {formik.values.city}, {formik.values.state}
              </Typography>
              <Typography variant="body2">
                <strong>Lead Reference:</strong> {leadId}
              </Typography>
            </Alert>
            <Alert severity="info" sx={{ mb: 3 }}>
              After conversion, the lead will be locked with a reference to the new customer in DMS.
              The customer will be available for use in orders, visits, and other SFA operations.
            </Alert>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Convert Lead to Customer
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Convert won lead to customer in DMS
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Lead successfully converted to customer! The customer has been created in DMS and the lead is now locked.
          Redirecting...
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
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <form onSubmit={formik.handleSubmit}>
            {renderStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={activeStep === 0 || loading}
                onClick={handleBack}
                startIcon={<Cancel />}
                sx={{ textTransform: 'none' }}
              >
                Back
              </Button>
              <Box>
                {activeStep === steps.length - 1 ? (
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<CheckCircle />}
                    disabled={loading}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    {loading ? 'Converting...' : 'Convert to Customer'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    Next
                  </Button>
                )}
              </Box>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ConvertLeadToCustomerPage;

