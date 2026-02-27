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
  Switch,
  FormControlLabel,
  Alert,
} from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import DataTable from '../../components/common/DataTable';
import { SalesChannel } from '../../types';

const validationSchema = yup.object({
  retailerType: yup.string().required('Retailer type is required'),
  retailerCategory: yup.string().required('Retailer category is required'),
  reportingHierarchyName: yup.string().required('Reporting hierarchy name is required'),
  salesman: yup.string().required('Salesman is required'),
  contactPerson: yup.string().required('Contact person is required'),
});

const SalesChannelPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [mode, setMode] = useState<'interface' | 'batch'>('interface');
  const [channels, setChannels] = useState<SalesChannel[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      retailerType: '',
      retailerCategory: '',
      parentSalesChannel: '',
      reportingHierarchyName: '',
      isdOnCounter: false,
      isChild: false,
      salesman: '',
      contactPerson: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setError('');
      setLoading(true);
      
      // TODO: Replace with actual API call
      setTimeout(() => {
        const newChannel: SalesChannel = {
          id: Date.now().toString(),
          ...values,
          status: 'active',
          organizationId: 'org-1',
        };
        setChannels([...channels, newChannel]);
        formik.resetForm();
        setLoading(false);
        setTabValue(1); // Switch to search tab
      }, 1000);
    },
  });

  const columns = [
    { id: 'retailerType', label: 'Retailer Type', minWidth: 120 },
    { id: 'retailerCategory', label: 'Category', minWidth: 120 },
    { id: 'reportingHierarchyName', label: 'Hierarchy', minWidth: 150 },
    { id: 'salesman', label: 'Salesman', minWidth: 120 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Sales Channel Management
      </Typography>

      <Paper elevation={3}>
        <Tabs value={tabValue} onChange={(_e, newValue) => setTabValue(newValue)}>
          <Tab label="Create Sales Channel" />
          <Tab label="Search & Export Channels" />
        </Tabs>

        {tabValue === 0 && (
          <Box sx={{ p: 3 }}>
            <Box sx={{ mb: 3 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={mode === 'batch'}
                    onChange={(e) => setMode(e.target.checked ? 'batch' : 'interface')}
                  />
                }
                label="Batch Mode"
              />
            </Box>

            {mode === 'interface' ? (
              <Box component="form" onSubmit={formik.handleSubmit}>
                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="retailerType"
                      name="retailerType"
                      label="Retailer Type"
                      select
                      required
                      value={formik.values.retailerType}
                      onChange={formik.handleChange}
                      error={formik.touched.retailerType && Boolean(formik.errors.retailerType)}
                      helperText={formik.touched.retailerType && formik.errors.retailerType}
                    >
                      <MenuItem value="type1">Type 1</MenuItem>
                      <MenuItem value="type2">Type 2</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="retailerCategory"
                      name="retailerCategory"
                      label="Retailer Category"
                      select
                      required
                      value={formik.values.retailerCategory}
                      onChange={formik.handleChange}
                      error={formik.touched.retailerCategory && Boolean(formik.errors.retailerCategory)}
                      helperText={formik.touched.retailerCategory && formik.errors.retailerCategory}
                    >
                      <MenuItem value="cat1">Category 1</MenuItem>
                      <MenuItem value="cat2">Category 2</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="parentSalesChannel"
                      name="parentSalesChannel"
                      label="Parent Sales Channel"
                      select
                      value={formik.values.parentSalesChannel}
                      onChange={formik.handleChange}
                    >
                      <MenuItem value="">None</MenuItem>
                      {/* TODO: Load from API */}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="reportingHierarchyName"
                      name="reportingHierarchyName"
                      label="Reporting Hierarchy Name"
                      required
                      value={formik.values.reportingHierarchyName}
                      onChange={formik.handleChange}
                      error={formik.touched.reportingHierarchyName && Boolean(formik.errors.reportingHierarchyName)}
                      helperText={formik.touched.reportingHierarchyName && formik.errors.reportingHierarchyName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formik.values.isdOnCounter}
                          onChange={(e) => formik.setFieldValue('isdOnCounter', e.target.checked)}
                        />
                      }
                      label="ISD on Counter"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formik.values.isChild}
                          onChange={(e) => formik.setFieldValue('isChild', e.target.checked)}
                        />
                      }
                      label="Is Child"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="salesman"
                      name="salesman"
                      label="Salesman"
                      required
                      value={formik.values.salesman}
                      onChange={formik.handleChange}
                      error={formik.touched.salesman && Boolean(formik.errors.salesman)}
                      helperText={formik.touched.salesman && formik.errors.salesman}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="contactPerson"
                      name="contactPerson"
                      label="Contact Person"
                      required
                      value={formik.values.contactPerson}
                      onChange={formik.handleChange}
                      error={formik.touched.contactPerson && Boolean(formik.errors.contactPerson)}
                      helperText={formik.touched.contactPerson && formik.errors.contactPerson}
                    />
                  </Grid>
                </Grid>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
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
                    {loading ? 'Creating...' : 'Create Channel'}
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Batch Upload
                </Typography>
                {/* TODO: Add batch upload component */}
                <Button variant="outlined" component="label">
                  Upload Excel
                  <input type="file" hidden accept=".xlsx,.xls,.csv" />
                </Button>
              </Box>
            )}
          </Box>
        )}

        {tabValue === 1 && (
          <Box sx={{ p: 3 }}>
            <DataTable columns={columns} rows={channels} />
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default SalesChannelPage;

