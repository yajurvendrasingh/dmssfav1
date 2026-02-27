import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
  Alert,
  IconButton,
  Chip,
  Tabs,
  Tab,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputAdornment,
} from '@mui/material';
import { Add, Delete, Edit, Upload, Download, ExpandMore, Visibility, Search } from '@mui/icons-material';
import { createRoute, getRoutes, updateRoute, deleteRoute, bulkUploadRoutes, Route } from '../../../services/sfaApi';
import { getRetailers, getSFAUsers } from '../../../services/dmsApi';
import { Retailer } from '../../../types';
import DataTable from '../../../components/common/DataTable';

const validationSchema = yup.object({
  sfaUserId: yup.string().required('SFA selection is required'),
  name: yup.string().required('Route name is required'),
  code: yup.string(),
  description: yup.string(),
  retailerIds: yup.array().of(yup.string()).min(1, 'At least one retailer is required'),
});

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

const RouteManagementPage = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [retailers, setRetailers] = useState<Retailer[]>([]);
  const [sfaUsers, setSfaUsers] = useState<Array<{ id: string; name: string; email: string; mobile: string; role: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);
  const [tabValue, setTabValue] = useState(0);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    routeName: '',
    sfaUser: '',
    retailer: '',
  });
  const [selectedRetailerId, setSelectedRetailerId] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [routesData, retailersData, sfaUsersData] = await Promise.all([
        getRoutes(),
        getRetailers(),
        getSFAUsers(),
      ]);
      // Use mock data if API returns empty
      setRoutes(routesData.length > 0 ? routesData : [
        { id: '1', name: 'Route A', code: 'RT-A', description: 'Route for Distributors A, B, C', sfaUserId: '1', sfaUserName: 'John Doe', retailerIds: ['1', '2', '3'], retailerNames: ['ABC Retail Store', 'XYZ Trading', 'Premium Electronics'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-15', updatedAt: '2024-01-15' },
        { id: '2', name: 'Route B', code: 'RT-B', description: 'Route for Distributors X, Y, Z', sfaUserId: '2', sfaUserName: 'Jane Smith', retailerIds: ['4', '5', '6'], retailerNames: ['Global Distributors', 'Metro Retail Chain', 'City Mart'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-14', updatedAt: '2024-01-14' },
        { id: '3', name: 'Route C', code: 'RT-C', description: 'Route for Premium Customers', sfaUserId: '1', sfaUserName: 'John Doe', retailerIds: ['7', '8'], retailerNames: ['Super Value Stores', 'Prime Wholesale'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-13', updatedAt: '2024-01-13' },
      ]);
      setRetailers(retailersData.length > 0 ? retailersData : [
        { id: '1', retailerName: 'ABC Retail Store', retailerCode: 'RTL-001', organizationId: 'org-1', mobileNumber: '9876543210', emailId: 'abc@example.com', country: 'India', state: 'Maharashtra', city: 'Mumbai', pinCode: '400001', addressLine1: '123 Main St', openingStockDate: '2024-01-01', counterPotentialValue: 50000, counterPotentialVolume: 100, status: 'active' },
        { id: '2', retailerName: 'XYZ Trading', retailerCode: 'RTL-002', organizationId: 'org-1', mobileNumber: '9876543211', emailId: 'xyz@example.com', country: 'India', state: 'Maharashtra', city: 'Pune', pinCode: '411001', addressLine1: '456 Park Ave', openingStockDate: '2024-01-01', counterPotentialValue: 75000, counterPotentialVolume: 150, status: 'active' },
        { id: '3', retailerName: 'Premium Electronics', retailerCode: 'RTL-003', organizationId: 'org-1', mobileNumber: '9876543212', emailId: 'premium@example.com', country: 'India', state: 'Gujarat', city: 'Ahmedabad', pinCode: '380001', addressLine1: '789 Commerce Rd', openingStockDate: '2024-01-01', counterPotentialValue: 120000, counterPotentialVolume: 200, status: 'active' },
        { id: '4', retailerName: 'Global Distributors', retailerCode: 'RTL-004', organizationId: 'org-1', mobileNumber: '9876543213', emailId: 'global@example.com', country: 'India', state: 'Karnataka', city: 'Bangalore', pinCode: '560001', addressLine1: '321 Business Park', openingStockDate: '2024-01-01', counterPotentialValue: 90000, counterPotentialVolume: 180, status: 'active' },
        { id: '5', retailerName: 'Metro Retail Chain', retailerCode: 'RTL-005', organizationId: 'org-1', mobileNumber: '9876543214', emailId: 'metro@example.com', country: 'India', state: 'Delhi', city: 'New Delhi', pinCode: '110001', addressLine1: '654 Market St', openingStockDate: '2024-01-01', counterPotentialValue: 200000, counterPotentialVolume: 300, status: 'active' },
        { id: '6', retailerName: 'City Mart', retailerCode: 'RTL-006', organizationId: 'org-1', mobileNumber: '9876543215', emailId: 'citymart@example.com', country: 'India', state: 'Tamil Nadu', city: 'Chennai', pinCode: '600001', addressLine1: '147 Shopping Mall', openingStockDate: '2024-01-01', counterPotentialValue: 65000, counterPotentialVolume: 120, status: 'active' },
        { id: '7', retailerName: 'Super Value Stores', retailerCode: 'RTL-007', organizationId: 'org-1', mobileNumber: '9876543216', emailId: 'supervalue@example.com', country: 'India', state: 'West Bengal', city: 'Kolkata', pinCode: '700001', addressLine1: '258 Trade Center', openingStockDate: '2024-01-01', counterPotentialValue: 150000, counterPotentialVolume: 250, status: 'active' },
        { id: '8', retailerName: 'Prime Wholesale', retailerCode: 'RTL-008', organizationId: 'org-1', mobileNumber: '9876543217', emailId: 'prime@example.com', country: 'India', state: 'Rajasthan', city: 'Jaipur', pinCode: '302001', addressLine1: '369 Industrial Area', openingStockDate: '2024-01-01', counterPotentialValue: 85000, counterPotentialVolume: 170, status: 'active' },
        { id: '9', retailerName: 'Elite Trading Co.', retailerCode: 'RTL-009', organizationId: 'org-1', mobileNumber: '9876543218', emailId: 'elite@example.com', country: 'India', state: 'Punjab', city: 'Chandigarh', pinCode: '160001', addressLine1: '741 Commercial Hub', openingStockDate: '2024-01-01', counterPotentialValue: 110000, counterPotentialVolume: 220, status: 'active' },
        { id: '10', retailerName: 'Best Buy Retail', retailerCode: 'RTL-010', organizationId: 'org-1', mobileNumber: '9876543219', emailId: 'bestbuy@example.com', country: 'India', state: 'Haryana', city: 'Gurgaon', pinCode: '122001', addressLine1: '852 Retail Plaza', openingStockDate: '2024-01-01', counterPotentialValue: 95000, counterPotentialVolume: 190, status: 'active' },
      ]);
      setSfaUsers(sfaUsersData.length > 0 ? sfaUsersData : [
        { id: '1', name: 'John Doe', email: 'john.doe@example.com', mobile: '9876543210', role: 'SFA' },
        { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', mobile: '9876543211', role: 'SFA' },
        { id: '3', name: 'Mike Johnson', email: 'mike.johnson@example.com', mobile: '9876543212', role: 'SFA' },
        { id: '4', name: 'Sarah Williams', email: 'sarah.williams@example.com', mobile: '9876543213', role: 'SFA' },
      ]);
    } catch (err) {
      setError('Failed to load data');
      // Set mock data on error
      setRoutes([
        { id: '1', name: 'Route A', code: 'RT-A', description: 'Route for Distributors A, B, C', sfaUserId: '1', sfaUserName: 'John Doe', retailerIds: ['1', '2', '3'], retailerNames: ['ABC Retail Store', 'XYZ Trading', 'Premium Electronics'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-15', updatedAt: '2024-01-15' },
        { id: '2', name: 'Route B', code: 'RT-B', description: 'Route for Distributors X, Y, Z', sfaUserId: '2', sfaUserName: 'Jane Smith', retailerIds: ['4', '5', '6'], retailerNames: ['Global Distributors', 'Metro Retail Chain', 'City Mart'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-14', updatedAt: '2024-01-14' },
      ]);
      setRetailers([
        { id: '1', retailerName: 'ABC Retail Store', retailerCode: 'RTL-001', organizationId: 'org-1', mobileNumber: '9876543210', emailId: 'abc@example.com', country: 'India', state: 'Maharashtra', city: 'Mumbai', pinCode: '400001', addressLine1: '123 Main St', openingStockDate: '2024-01-01', counterPotentialValue: 50000, counterPotentialVolume: 100, status: 'active' },
        { id: '2', retailerName: 'XYZ Trading', retailerCode: 'RTL-002', organizationId: 'org-1', mobileNumber: '9876543211', emailId: 'xyz@example.com', country: 'India', state: 'Maharashtra', city: 'Pune', pinCode: '411001', addressLine1: '456 Park Ave', openingStockDate: '2024-01-01', counterPotentialValue: 75000, counterPotentialVolume: 150, status: 'active' },
        { id: '3', retailerName: 'Premium Electronics', retailerCode: 'RTL-003', organizationId: 'org-1', mobileNumber: '9876543212', emailId: 'premium@example.com', country: 'India', state: 'Gujarat', city: 'Ahmedabad', pinCode: '380001', addressLine1: '789 Commerce Rd', openingStockDate: '2024-01-01', counterPotentialValue: 120000, counterPotentialVolume: 200, status: 'active' },
        { id: '4', retailerName: 'Global Distributors', retailerCode: 'RTL-004', organizationId: 'org-1', mobileNumber: '9876543213', emailId: 'global@example.com', country: 'India', state: 'Karnataka', city: 'Bangalore', pinCode: '560001', addressLine1: '321 Business Park', openingStockDate: '2024-01-01', counterPotentialValue: 90000, counterPotentialVolume: 180, status: 'active' },
        { id: '5', retailerName: 'Metro Retail Chain', retailerCode: 'RTL-005', organizationId: 'org-1', mobileNumber: '9876543214', emailId: 'metro@example.com', country: 'India', state: 'Delhi', city: 'New Delhi', pinCode: '110001', addressLine1: '654 Market St', openingStockDate: '2024-01-01', counterPotentialValue: 200000, counterPotentialVolume: 300, status: 'active' },
      ]);
      setSfaUsers([
        { id: '1', name: 'John Doe', email: 'john.doe@example.com', mobile: '9876543210', role: 'SFA' },
        { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', mobile: '9876543211', role: 'SFA' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      sfaUserId: '',
      name: '',
      code: '',
      description: '',
      retailerIds: [] as string[],
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setError('');
      setSuccess('');
      setLoading(true);

      try {
        if (editingRoute) {
          await updateRoute(editingRoute.id, values);
          setSuccess('Route updated successfully');
        } else {
          await createRoute({
            ...values,
            createdBy: 'current-user-id', // TODO: Get from auth context
          });
          setSuccess('Route created successfully');
        }
        await loadData();
        handleCloseDialog();
        formik.resetForm();
        setSelectedRetailerId('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to save route');
      } finally {
        setLoading(false);
      }
    },
  });

  const handleOpenDialog = (route?: Route) => {
    if (route) {
      setEditingRoute(route);
      formik.setValues({
        sfaUserId: route.sfaUserId || '',
        name: route.name,
        code: route.code || '',
        description: route.description || '',
        retailerIds: route.retailerIds || [],
      });
    } else {
      setEditingRoute(null);
      formik.resetForm();
    }
    setSelectedRetailerId('');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingRoute(null);
    formik.resetForm();
    setSelectedRetailerId('');
  };

  const handleAddRetailer = () => {
    if (!selectedRetailerId) {
      return;
    }
    if (formik.values.retailerIds.includes(selectedRetailerId)) {
      setError('This retailer is already in the list');
      return;
    }
    formik.setFieldValue('retailerIds', [...formik.values.retailerIds, selectedRetailerId]);
    setSelectedRetailerId('');
    setError('');
  };

  const handleRemoveRetailer = (retailerId: string) => {
    formik.setFieldValue(
      'retailerIds',
      formik.values.retailerIds.filter((id) => id !== retailerId)
    );
  };

  const handleDelete = async (routeId: string) => {
    if (window.confirm('Are you sure you want to delete this route?')) {
      try {
        await deleteRoute(routeId);
        setSuccess('Route deleted successfully');
        await loadData();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete route');
      }
    }
  };

  const handleBulkUpload = async () => {
    if (!uploadFile) {
      setError('Please select a file');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const result = await bulkUploadRoutes(uploadFile);
      if (result.success) {
        setSuccess(`Successfully uploaded ${result.created} routes`);
        setUploadFile(null);
        await loadData();
      } else {
        setError(result.message || 'Upload failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload routes');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
    }
  };

  const downloadTemplate = () => {
    const template = `SFA User ID,SFA User Name,Route Name,Route Code,Description,Retailer Codes (comma-separated)
user-001,John Doe,Route A,RT-A,Route for Distributors A,B,C,RT001,RT002,RT003
user-002,Jane Smith,Route B,RT-B,Route for Distributors X,Y,Z,RT004,RT005,RT006`;
    
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'route_upload_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleSearch = () => {
    setShowSearchResults(true);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      routeName: '',
      sfaUser: '',
      retailer: '',
    });
    setShowSearchResults(false);
  };

  const filteredRoutes = routes.filter((route) => {
    if (!showSearchResults) return true;
    const matchesName = !searchFilters.routeName || route.name.toLowerCase().includes(searchFilters.routeName.toLowerCase());
    const matchesSFA = !searchFilters.sfaUser || route.sfaUserId === searchFilters.sfaUser;
    const matchesRetailer = !searchFilters.retailer || route.retailerIds.includes(searchFilters.retailer);
    return matchesName && matchesSFA && matchesRetailer;
  });

  const columns = [
    { id: 'name', label: 'Route Name', minWidth: 150 },
    { id: 'code', label: 'Route Code', minWidth: 120 },
    { id: 'sfaUserName', label: 'SFA User', minWidth: 150 },
    { id: 'retailerCount', label: 'Retailers', minWidth: 100 },
    { id: 'description', label: 'Description', minWidth: 200 },
    {
      id: 'actions',
      label: 'Actions',
      minWidth: 150,
      format: (_value: unknown, row: Route) => (
        <Box>
          <IconButton size="small" onClick={() => handleOpenDialog(row)} color="primary">
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => handleDelete(row.id)} color="error">
            <Delete fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  const getRetailerNames = (retailerIds: string[]): string => {
    const names = retailerIds
      .map((id) => retailers.find((r) => r.id === id)?.retailerName)
      .filter(Boolean);
    return names.join(', ') || 'N/A';
  };

  const getSFAUserName = (sfaUserId?: string): string => {
    if (!sfaUserId) return 'N/A';
    const user = sfaUsers.find((u) => u.id === sfaUserId);
    return user?.name || 'N/A';
  };

  const tableData = filteredRoutes.map((route) => ({
    ...route,
    sfaUserName: getSFAUserName(route.sfaUserId),
    retailerCount: `${route.retailerIds.length} retailers`,
    retailerNames: getRetailerNames(route.retailerIds),
  }));

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Create Accordion */}
      <Accordion
        expanded={accordionExpanded === 'create'}
        onChange={handleAccordionChange('create')}
        sx={{
          mb: accordionExpanded === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: accordionExpanded === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create Route
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
            <Tabs
              value={tabValue}
              onChange={(_, newValue) => setTabValue(newValue)}
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  color: '#8392ab',
                  minHeight: 48,
                  '&.Mui-selected': {
                    color: '#5e72e4',
                  },
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#5e72e4',
                },
              }}
            >
              <Tab label="Create via UI" />
              <Tab label="Bulk Upload" />
            </Tabs>
          </Box>

          <Card
            elevation={0}
            sx={{
              border: 'none',
              borderTop: '1px solid',
              borderColor: 'divider',
              borderRadius: 0,
              backgroundColor: '#ffffff',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <TabPanel value={tabValue} index={0}>
                <Box component="form" onSubmit={formik.handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        select
                        label="SFA User *"
                        name="sfaUserId"
                        value={formik.values.sfaUserId}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.sfaUserId && Boolean(formik.errors.sfaUserId)}
                        helperText={formik.touched.sfaUserId && typeof formik.errors.sfaUserId === 'string' ? formik.errors.sfaUserId : ''}
                        required
                        size="small"
                      >
                        {sfaUsers.map((user) => (
                          <MenuItem key={user.id} value={user.id}>
                            {user.name} ({user.email})
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Route Name *"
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
                        label="Route Code (Optional)"
                        name="code"
                        value={formik.values.code}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Description (Optional)"
                        name="description"
                        value={formik.values.description}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        multiline
                        rows={3}
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: '#344767' }}>
                        Select Retailers *
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                        <TextField
                          fullWidth
                          select
                          label="Retailer"
                          value={selectedRetailerId}
                          onChange={(e) => setSelectedRetailerId(e.target.value)}
                          size="small"
                          sx={{ flex: 1 }}
                        >
                          {retailers
                            .filter((retailer) => !formik.values.retailerIds.includes(retailer.id))
                            .map((retailer) => (
                              <MenuItem key={retailer.id} value={retailer.id}>
                                {retailer.retailerName} ({retailer.retailerCode})
                              </MenuItem>
                            ))}
                        </TextField>
                        <Button
                          variant="contained"
                          onClick={handleAddRetailer}
                          disabled={!selectedRetailerId}
                          size="small"
                          sx={{
                            px: 2.5,
                            py: 0.75,
                            fontWeight: 600,
                            bgcolor: '#5e72e4',
                            '&:hover': { bgcolor: '#4c63d2' },
                            textTransform: 'none',
                            minWidth: 120,
                          }}
                        >
                          Add to List
                        </Button>
                      </Box>
                      {formik.touched.retailerIds && formik.errors.retailerIds && (
                        <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
                          {typeof formik.errors.retailerIds === 'string' ? formik.errors.retailerIds : 'At least one retailer is required'}
                        </Typography>
                      )}
                      {formik.values.retailerIds.length > 0 ? (
                        <Card
                          elevation={0}
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            backgroundColor: '#f8f9fa',
                          }}
                        >
                          <CardContent sx={{ p: 2 }}>
                            <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 600, color: '#344767' }}>
                              Selected Retailers ({formik.values.retailerIds.length}):
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              {formik.values.retailerIds.map((retailerId) => {
                                const retailer = retailers.find((r) => r.id === retailerId);
                                return retailer ? (
                                  <Box
                                    key={retailerId}
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      p: 1.5,
                                      bgcolor: '#ffffff',
                                      borderRadius: 1,
                                      border: '1px solid',
                                      borderColor: 'divider',
                                    }}
                                  >
                                    <Typography variant="body2" sx={{ color: '#344767' }}>
                                      {retailer.retailerName} ({retailer.retailerCode})
                                    </Typography>
                                    <IconButton
                                      size="small"
                                      onClick={() => handleRemoveRetailer(retailerId)}
                                      sx={{
                                        color: '#f5365c',
                                        '&:hover': {
                                          bgcolor: 'rgba(245, 54, 92, 0.08)',
                                        },
                                      }}
                                    >
                                      <Delete fontSize="small" />
                                    </IconButton>
                                  </Box>
                                ) : null;
                              })}
                            </Box>
                          </CardContent>
                        </Card>
                      ) : (
                        <Alert severity="info" sx={{ borderRadius: 2 }}>
                          No retailers selected. Please select a retailer and click "Add to List".
                        </Alert>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                        <Button
                          variant="outlined"
                          onClick={() => {
                            formik.resetForm();
                            setSelectedRetailerId('');
                            setAccordionExpanded(false);
                          }}
                          size="small"
                          sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          variant="contained"
                          disabled={loading}
                          size="small"
                          sx={{
                            px: 2.5,
                            py: 0.75,
                            fontWeight: 600,
                            bgcolor: '#5e72e4',
                            '&:hover': { bgcolor: '#4c63d2' },
                          }}
                        >
                          {loading ? 'Saving...' : 'Save'}
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767' }}>
                  Bulk Upload Routes
                </Typography>
                <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                  Upload a CSV file with route information. Download the template to see the required format.
                </Alert>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      onClick={downloadTemplate}
                      sx={{ textTransform: 'none', mb: 2 }}
                    >
                      Download Template
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      type="file"
                      inputProps={{ accept: '.csv' }}
                      onChange={handleFileChange}
                      size="small"
                      helperText="Select a CSV file to upload"
                    />
                  </Grid>
                  {uploadFile && (
                    <Grid item xs={12}>
                      <Chip label={uploadFile.name} onDelete={() => setUploadFile(null)} />
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                      <Button
                        variant="outlined"
                        onClick={() => {
                          setUploadFile(null);
                          setAccordionExpanded(false);
                        }}
                        size="small"
                        sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="contained"
                        startIcon={<Upload />}
                        onClick={handleBulkUpload}
                        disabled={!uploadFile || uploading}
                        size="small"
                        sx={{
                          px: 2.5,
                          py: 0.75,
                          fontWeight: 600,
                          bgcolor: '#5e72e4',
                          '&:hover': { bgcolor: '#4c63d2' },
                        }}
                      >
                        {uploading ? 'Uploading...' : 'Upload Routes'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </TabPanel>
            </CardContent>
          </Card>
        </AccordionDetails>
      </Accordion>

      {/* View Accordion */}
      <Accordion
        expanded={accordionExpanded === 'view'}
        onChange={handleAccordionChange('view')}
        sx={{
          mb: accordionExpanded === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: accordionExpanded === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View Routes
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <Card
            elevation={0}
            sx={{
              border: 'none',
              borderTop: '1px solid',
              borderColor: 'divider',
              borderRadius: 0,
              backgroundColor: '#ffffff',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Route Name"
                    value={searchFilters.routeName}
                    onChange={(e) => setSearchFilters({ ...searchFilters, routeName: e.target.value })}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="SFA User"
                    select
                    value={searchFilters.sfaUser}
                    onChange={(e) => setSearchFilters({ ...searchFilters, sfaUser: e.target.value })}
                  >
                    <MenuItem value="">All</MenuItem>
                    {sfaUsers.map((user) => (
                      <MenuItem key={user.id} value={user.id}>
                        {user.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Retailer"
                    select
                    value={searchFilters.retailer}
                    onChange={(e) => setSearchFilters({ ...searchFilters, retailer: e.target.value })}
                  >
                    <MenuItem value="">All</MenuItem>
                    {retailers.map((retailer) => (
                      <MenuItem key={retailer.id} value={retailer.id}>
                        {retailer.retailerName}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={handleClearSearch}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Clear
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSearch}
                  size="small"
                  sx={{
                    px: 2.5,
                    py: 0.75,
                    fontWeight: 600,
                    bgcolor: '#5e72e4',
                    '&:hover': { bgcolor: '#4c63d2' },
                  }}
                >
                  Search
                </Button>
              </Box>
            </CardContent>
          </Card>
        </AccordionDetails>
      </Accordion>

      {/* Routes List Card - Appears below search when search is clicked */}
      {accordionExpanded === 'view' && showSearchResults && (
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
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <DataTable columns={columns} rows={tableData} />
            )}
          </CardContent>
        </Card>
      )}

      {/* Create/Edit Route Dialog - Keep for edit functionality */}
      {openDialog && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1300,
          }}
          onClick={handleCloseDialog}
        >
          <Card
            elevation={0}
            sx={{
              maxWidth: 600,
              width: '90%',
              maxHeight: '90vh',
              overflow: 'auto',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Box sx={{ p: 2.5, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
                {editingRoute ? 'Edit Route' : 'Create Route'}
              </Typography>
            </Box>
            <CardContent sx={{ p: 2.5 }}>
              <Box component="form" onSubmit={formik.handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      select
                      label="SFA User *"
                      name="sfaUserId"
                      value={formik.values.sfaUserId}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.sfaUserId && Boolean(formik.errors.sfaUserId)}
                      helperText={formik.touched.sfaUserId && typeof formik.errors.sfaUserId === 'string' ? formik.errors.sfaUserId : ''}
                      required
                      size="small"
                    >
                      {sfaUsers.map((user) => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.name} ({user.email})
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Route Name *"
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
                      label="Route Code (Optional)"
                      name="code"
                      value={formik.values.code}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description (Optional)"
                      name="description"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      multiline
                      rows={3}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: '#344767' }}>
                      Select Retailers *
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                      <TextField
                        fullWidth
                        select
                        label="Retailer"
                        value={selectedRetailerId}
                        onChange={(e) => setSelectedRetailerId(e.target.value)}
                        size="small"
                        sx={{ flex: 1 }}
                      >
                        {retailers
                          .filter((retailer) => !formik.values.retailerIds.includes(retailer.id))
                          .map((retailer) => (
                            <MenuItem key={retailer.id} value={retailer.id}>
                              {retailer.retailerName} ({retailer.retailerCode})
                            </MenuItem>
                          ))}
                      </TextField>
                      <Button
                        variant="contained"
                        onClick={handleAddRetailer}
                        disabled={!selectedRetailerId}
                        size="small"
                        sx={{
                          px: 2.5,
                          py: 0.75,
                          fontWeight: 600,
                          bgcolor: '#5e72e4',
                          '&:hover': { bgcolor: '#4c63d2' },
                          textTransform: 'none',
                          minWidth: 120,
                        }}
                      >
                        Add to List
                      </Button>
                    </Box>
                    {formik.touched.retailerIds && formik.errors.retailerIds && (
                      <Typography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
                        {typeof formik.errors.retailerIds === 'string' ? formik.errors.retailerIds : 'At least one retailer is required'}
                      </Typography>
                    )}
                    {formik.values.retailerIds.length > 0 ? (
                      <Card
                        elevation={0}
                        sx={{
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 1,
                          backgroundColor: '#f8f9fa',
                        }}
                      >
                        <CardContent sx={{ p: 2 }}>
                          <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 600, color: '#344767' }}>
                            Selected Retailers ({formik.values.retailerIds.length}):
                          </Typography>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {formik.values.retailerIds.map((retailerId) => {
                              const retailer = retailers.find((r) => r.id === retailerId);
                              return retailer ? (
                                <Box
                                  key={retailerId}
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    p: 1.5,
                                    bgcolor: '#ffffff',
                                    borderRadius: 1,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                  }}
                                >
                                  <Typography variant="body2" sx={{ color: '#344767' }}>
                                    {retailer.retailerName} ({retailer.retailerCode})
                                  </Typography>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleRemoveRetailer(retailerId)}
                                    sx={{
                                      color: '#f5365c',
                                      '&:hover': {
                                        bgcolor: 'rgba(245, 54, 92, 0.08)',
                                      },
                                    }}
                                  >
                                    <Delete fontSize="small" />
                                  </IconButton>
                                </Box>
                              ) : null;
                            })}
                          </Box>
                        </CardContent>
                      </Card>
                    ) : (
                      <Alert severity="info" sx={{ borderRadius: 2 }}>
                        No retailers selected. Please select a retailer and click "Add to List".
                      </Alert>
                    )}
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 3 }}>
                  <Button onClick={handleCloseDialog} sx={{ textTransform: 'none' }}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    {loading ? 'Saving...' : editingRoute ? 'Update' : 'Create'}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default RouteManagementPage;
