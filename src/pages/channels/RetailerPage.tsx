import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  Button,
  TextField,
  Grid,
  MenuItem,
  Alert,
  Link,
} from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import DataTable from '../../components/common/DataTable';
import { Retailer } from '../../types';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const validationSchema = yup.object({
  retailerName: yup.string().required('Retailer name is required'),
  retailerCode: yup.string().required('Retailer code is required'),
  mobileNumber: yup.string().required('Mobile number is required'),
  emailId: yup.string().email('Invalid email').required('Email is required'),
  country: yup.string().required('Country is required'),
  state: yup.string().required('State is required'),
  city: yup.string().required('City is required'),
  pinCode: yup.string().required('Pin code is required'),
});

const RetailerPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [mode, setMode] = useState<'interface' | 'batch'>('interface');
  const [retailers, setRetailers] = useState<Retailer[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      retailerName: '',
      retailerCode: '',
      mobileNumber: '',
      emailId: '',
      country: '',
      state: '',
      city: '',
      pinCode: '',
      addressLine1: '',
      addressLine2: '',
      openingStockDate: '',
      counterPotentialValue: 0,
      counterPotentialVolume: 0,
      latitude: '',
      longitude: '',
      bankName: '',
      accountHolderName: '',
      bankAccountNumber: '',
      branchLocation: '',
      ifscCode: '',
      gstNo: '',
      panNo: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setError('');
      setLoading(true);
      
      // TODO: Replace with actual API call
      setTimeout(() => {
        const newRetailer: Retailer = {
          id: Date.now().toString(),
          ...values,
          counterPotentialValue: Number(values.counterPotentialValue) || 0,
          counterPotentialVolume: Number(values.counterPotentialVolume) || 0,
          latitude: values.latitude ? Number(values.latitude) : undefined,
          longitude: values.longitude ? Number(values.longitude) : undefined,
          status: 'active',
          organizationId: 'org-1',
        };
        setRetailers([...retailers, newRetailer]);
        formik.resetForm();
        setLoading(false);
        setTabValue(1);
      }, 1000);
    },
  });

  const columns = [
    { id: 'retailerName', label: 'Retailer Name', minWidth: 150 },
    { id: 'retailerCode', label: 'Code', minWidth: 100 },
    { id: 'mobileNumber', label: 'Mobile', minWidth: 120 },
    { id: 'emailId', label: 'Email', minWidth: 200 },
    { id: 'city', label: 'City', minWidth: 100 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Retailer Management
      </Typography>

      <Paper elevation={3}>
        <Tabs value={tabValue} onChange={(_e, newValue) => setTabValue(newValue)}>
          <Tab label="Create Retailer" />
          <Tab label="Search & Export Retailers" />
        </Tabs>

        {tabValue === 0 && (
          <Box sx={{ p: 3 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Button
                variant={mode === 'interface' ? 'contained' : 'outlined'}
                onClick={() => setMode('interface')}
                sx={{ textTransform: 'none' }}
              >
                Interface Mode
              </Button>
              <Button
                variant={mode === 'batch' ? 'contained' : 'outlined'}
                onClick={() => setMode('batch')}
                sx={{ textTransform: 'none' }}
              >
                Batch Mode
              </Button>
            </Box>

            {mode === 'interface' ? (
              <Box component="form" onSubmit={formik.handleSubmit}>
                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
                  Retailer Details
                </Typography>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="retailerName"
                      name="retailerName"
                      label="Retailer Name"
                      required
                      value={formik.values.retailerName}
                      onChange={formik.handleChange}
                      error={formik.touched.retailerName && Boolean(formik.errors.retailerName)}
                      helperText={formik.touched.retailerName && formik.errors.retailerName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="retailerCode"
                      name="retailerCode"
                      label="Retailer Code"
                      required
                      value={formik.values.retailerCode}
                      onChange={formik.handleChange}
                      error={formik.touched.retailerCode && Boolean(formik.errors.retailerCode)}
                      helperText={formik.touched.retailerCode && formik.errors.retailerCode}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="mobileNumber"
                      name="mobileNumber"
                      label="Mobile Number"
                      type="tel"
                      required
                      value={formik.values.mobileNumber}
                      onChange={formik.handleChange}
                      error={formik.touched.mobileNumber && Boolean(formik.errors.mobileNumber)}
                      helperText={formik.touched.mobileNumber && formik.errors.mobileNumber}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="emailId"
                      name="emailId"
                      label="Email ID"
                      type="email"
                      required
                      value={formik.values.emailId}
                      onChange={formik.handleChange}
                      error={formik.touched.emailId && Boolean(formik.errors.emailId)}
                      helperText={formik.touched.emailId && formik.errors.emailId}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="country"
                      name="country"
                      label="Country"
                      select
                      required
                      value={formik.values.country}
                      onChange={formik.handleChange}
                      error={formik.touched.country && Boolean(formik.errors.country)}
                      helperText={formik.touched.country && formik.errors.country}
                    >
                      <MenuItem value="india">India</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="state"
                      name="state"
                      label="State"
                      select
                      required
                      value={formik.values.state}
                      onChange={formik.handleChange}
                      error={formik.touched.state && Boolean(formik.errors.state)}
                      helperText={formik.touched.state && formik.errors.state}
                    >
                      <MenuItem value="maharashtra">Maharashtra</MenuItem>
                      <MenuItem value="gujarat">Gujarat</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="city"
                      name="city"
                      label="City"
                      select
                      required
                      value={formik.values.city}
                      onChange={formik.handleChange}
                      error={formik.touched.city && Boolean(formik.errors.city)}
                      helperText={formik.touched.city && formik.errors.city}
                    >
                      <MenuItem value="mumbai">Mumbai</MenuItem>
                      <MenuItem value="pune">Pune</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="pinCode"
                      name="pinCode"
                      label="Pin Code"
                      required
                      value={formik.values.pinCode}
                      onChange={formik.handleChange}
                      error={formik.touched.pinCode && Boolean(formik.errors.pinCode)}
                      helperText={formik.touched.pinCode && formik.errors.pinCode}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="addressLine1"
                      name="addressLine1"
                      label="Address Line 1"
                      value={formik.values.addressLine1}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="addressLine2"
                      name="addressLine2"
                      label="Address Line 2"
                      value={formik.values.addressLine2}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </Grid>

                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
                  Business Details
                </Typography>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="openingStockDate"
                      name="openingStockDate"
                      label="Opening Stock Date"
                      type="date"
                      value={formik.values.openingStockDate}
                      onChange={formik.handleChange}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="counterPotentialValue"
                      name="counterPotentialValue"
                      label="Counter Potential (Value)"
                      type="number"
                      value={formik.values.counterPotentialValue}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="counterPotentialVolume"
                      name="counterPotentialVolume"
                      label="Counter Potential (Volume)"
                      type="number"
                      value={formik.values.counterPotentialVolume}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </Grid>

                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
                  Geolocation
                </Typography>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="latitude"
                      name="latitude"
                      label="Latitude"
                      type="number"
                      value={formik.values.latitude}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="longitude"
                      name="longitude"
                      label="Longitude"
                      type="number"
                      value={formik.values.longitude}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </Grid>

                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
                  Banking Details
                </Typography>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="bankName"
                      name="bankName"
                      label="Bank Name"
                      value={formik.values.bankName}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="accountHolderName"
                      name="accountHolderName"
                      label="Account Holder Name"
                      value={formik.values.accountHolderName}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="bankAccountNumber"
                      name="bankAccountNumber"
                      label="Bank Account Number"
                      value={formik.values.bankAccountNumber}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="branchLocation"
                      name="branchLocation"
                      label="Branch Location"
                      value={formik.values.branchLocation}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="ifscCode"
                      name="ifscCode"
                      label="IFSC Code"
                      value={formik.values.ifscCode}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </Grid>

                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
                  KYC
                </Typography>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="gstNo"
                      name="gstNo"
                      label="GST No."
                      value={formik.values.gstNo}
                      onChange={formik.handleChange}
                    />
                    <Button variant="outlined" component="label" size="small" sx={{ mt: 1 }}>
                      Upload GST File
                      <input type="file" hidden accept=".pdf,.jpg,.png" />
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="panNo"
                      name="panNo"
                      label="PAN No."
                      value={formik.values.panNo}
                      onChange={formik.handleChange}
                    />
                    <Button variant="outlined" component="label" size="small" sx={{ mt: 1 }}>
                      Upload PAN File
                      <input type="file" hidden accept=".pdf,.jpg,.png" />
                    </Button>
                  </Grid>
                </Grid>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    onClick={() => formik.resetForm()}
                    sx={{ textTransform: 'none' }}
                  >
                    Reset
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                      backgroundColor: '#007bff',
                      textTransform: 'none',
                      '&:hover': { backgroundColor: '#0056b3' },
                    }}
                  >
                    {loading ? 'Creating...' : 'Create Retailer'}
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Batch Upload
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <Link href="#" download="retailer-template.xlsx" sx={{ color: '#007bff', fontWeight: 'medium' }}>
                    Download Template
                  </Link>
                </Box>
                <Button variant="outlined" component="label" startIcon={<CloudUploadIcon />}>
                  Upload Excel
                  <input type="file" hidden accept=".xlsx,.xls,.csv" />
                </Button>
              </Box>
            )}
          </Box>
        )}

        {tabValue === 1 && (
          <Box sx={{ p: 3 }}>
            <DataTable columns={columns} rows={retailers} />
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default RetailerPage;

