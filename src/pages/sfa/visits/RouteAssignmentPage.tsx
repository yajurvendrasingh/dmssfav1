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
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputAdornment,
} from '@mui/material';
import { Add, Delete, CalendarToday, ExpandMore, Visibility } from '@mui/icons-material';
import { 
  assignRouteToSFA, 
  getRouteAssignments, 
  deleteRouteAssignment, 
  RouteAssignment, 
  Route,
  getRoutes,
} from '../../../services/sfaApi';
import { getSFAUsers } from '../../../services/dmsApi';
import DataTable from '../../../components/common/DataTable';

const validationSchema = yup.object({
  routeId: yup.string().required('Route is required'),
  sfaUserId: yup.string().required('SFA user is required'),
  assignedDate: yup.string().required('Date is required'),
});

const RouteAssignmentPage = () => {
  const [assignments, setAssignments] = useState<RouteAssignment[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [sfaUsers, setSfaUsers] = useState<Array<{ id: string; name: string; email: string; mobile: string; role: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterSFA] = useState('');
  const [searchFilters, setSearchFilters] = useState({
    date: '',
    sfaUser: '',
    route: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadAssignments();
  }, [selectedDate, filterSFA]);

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [routesData, usersData] = await Promise.all([
        getRoutes(),
        getSFAUsers(),
      ]);
      // Use mock data if API returns empty
      setRoutes(routesData.length > 0 ? routesData : [
        { id: '1', name: 'Route A', code: 'RT-A', description: 'Route for Distributors A, B, C', sfaUserId: '1', sfaUserName: 'John Doe', retailerIds: ['1', '2', '3'], retailerNames: ['ABC Retail Store', 'XYZ Trading', 'Premium Electronics'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-15', updatedAt: '2024-01-15' },
        { id: '2', name: 'Route B', code: 'RT-B', description: 'Route for Distributors X, Y, Z', sfaUserId: '2', sfaUserName: 'Jane Smith', retailerIds: ['4', '5', '6'], retailerNames: ['Global Distributors', 'Metro Retail Chain', 'City Mart'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-14', updatedAt: '2024-01-14' },
        { id: '3', name: 'Route C', code: 'RT-C', description: 'Route for Premium Customers', sfaUserId: '1', sfaUserName: 'John Doe', retailerIds: ['7', '8'], retailerNames: ['Super Value Stores', 'Prime Wholesale'], organizationId: 'org-1', createdBy: 'user-1', createdAt: '2024-01-13', updatedAt: '2024-01-13' },
      ]);
      setSfaUsers(usersData.length > 0 ? usersData : [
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
      setSfaUsers([
        { id: '1', name: 'John Doe', email: 'john.doe@example.com', mobile: '9876543210', role: 'SFA' },
        { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', mobile: '9876543211', role: 'SFA' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const loadAssignments = async () => {
    try {
      const filters: { date?: string; sfaUserId?: string } = {};
      if (selectedDate) filters.date = selectedDate;
      if (filterSFA) filters.sfaUserId = filterSFA;
      
      const data = await getRouteAssignments(filters);
      // Use mock data if API returns empty
      setAssignments(data.length > 0 ? data : [
        { id: '1', routeId: '1', routeName: 'Route A', sfaUserId: '1', sfaUserName: 'John Doe', assignedDate: selectedDate || '2024-01-20', status: 'assigned', organizationId: 'org-1', createdAt: '2024-01-20' },
        { id: '2', routeId: '2', routeName: 'Route B', sfaUserId: '2', sfaUserName: 'Jane Smith', assignedDate: selectedDate || '2024-01-20', status: 'assigned', organizationId: 'org-1', createdAt: '2024-01-20' },
        { id: '3', routeId: '3', routeName: 'Route C', sfaUserId: '1', sfaUserName: 'John Doe', assignedDate: selectedDate || '2024-01-21', status: 'in-progress', organizationId: 'org-1', createdAt: '2024-01-21' },
      ]);
    } catch (err) {
      setError('Failed to load assignments');
      // Set mock data on error
      setAssignments([
        { id: '1', routeId: '1', routeName: 'Route A', sfaUserId: '1', sfaUserName: 'John Doe', assignedDate: selectedDate || '2024-01-20', status: 'assigned', organizationId: 'org-1', createdAt: '2024-01-20' },
        { id: '2', routeId: '2', routeName: 'Route B', sfaUserId: '2', sfaUserName: 'Jane Smith', assignedDate: selectedDate || '2024-01-20', status: 'assigned', organizationId: 'org-1', createdAt: '2024-01-20' },
      ]);
    }
  };

  const formik = useFormik({
    initialValues: {
      routeId: '',
      sfaUserId: '',
      assignedDate: selectedDate,
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setError('');
      setSuccess('');
      setLoading(true);

      try {
        // Check for duplicate assignment
        const existing = assignments.find(
          (a) => a.routeId === values.routeId && 
                 a.sfaUserId === values.sfaUserId && 
                 a.assignedDate === values.assignedDate
        );

        if (existing) {
          setError('This route is already assigned to this SFA on the selected date');
          setLoading(false);
          return;
        }

        await assignRouteToSFA({
          routeId: values.routeId,
          sfaUserId: values.sfaUserId,
          assignedDate: values.assignedDate,
          routeName: routes.find((r) => r.id === values.routeId)?.name || '',
          sfaUserName: sfaUsers.find((u) => u.id === values.sfaUserId)?.name || '',
        });
        
        setSuccess('Route assigned successfully');
        await loadAssignments();
        formik.resetForm();
        setAccordionExpanded(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to assign route');
      } finally {
        setLoading(false);
      }
    },
  });

  const handleSearch = () => {
    setShowSearchResults(true);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      date: '',
      sfaUser: '',
      route: '',
    });
    setShowSearchResults(false);
  };

  const filteredAssignments = assignments.filter((assignment) => {
    if (!showSearchResults) return true;
    const matchesDate = !searchFilters.date || assignment.assignedDate === searchFilters.date;
    const matchesSFA = !searchFilters.sfaUser || assignment.sfaUserId === searchFilters.sfaUser;
    const matchesRoute = !searchFilters.route || assignment.routeId === searchFilters.route;
    return matchesDate && matchesSFA && matchesRoute;
  });

  const handleDelete = async (assignmentId: string) => {
    if (window.confirm('Are you sure you want to remove this assignment?')) {
      try {
        await deleteRouteAssignment(assignmentId);
        setSuccess('Assignment removed successfully');
        await loadAssignments();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to remove assignment');
      }
    }
  };

  const columns = [
    { id: 'assignedDate', label: 'Date', minWidth: 120 },
    { id: 'routeName', label: 'Route', minWidth: 150 },
    { id: 'sfaUserName', label: 'SFA User', minWidth: 150 },
    { 
      id: 'status', 
      label: 'Status', 
      minWidth: 120,
      format: (_value: unknown, row: any) => row.statusChip || (
        <Chip
          label={row.status}
          color={getStatusColor(row.status) as 'success' | 'warning' | 'default'}
          size="small"
        />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      minWidth: 100,
      format: (_value: unknown, row: RouteAssignment) => (
        <IconButton size="small" onClick={() => handleDelete(row.id)} color="error">
          <Delete fontSize="small" />
        </IconButton>
      ),
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  const tableData = filteredAssignments.map((assignment) => ({
    ...assignment,
    statusChip: (
      <Chip
        label={assignment.status}
        color={getStatusColor(assignment.status) as 'success' | 'warning' | 'default'}
        size="small"
      />
    ),
  }));

  // Group assignments by SFA user for calendar view
  const assignmentsBySFA = filteredAssignments.reduce((acc, assignment) => {
    if (!acc[assignment.sfaUserId]) {
      acc[assignment.sfaUserId] = [];
    }
    acc[assignment.sfaUserId].push(assignment);
    return acc;
  }, {} as Record<string, RouteAssignment[]>);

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
              Assign Route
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
              <Box component="form" onSubmit={formik.handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Assignment Date *"
                      name="assignedDate"
                      value={formik.values.assignedDate}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.assignedDate && Boolean(formik.errors.assignedDate)}
                      helperText={formik.touched.assignedDate && typeof formik.errors.assignedDate === 'string' ? formik.errors.assignedDate : ''}
                      InputLabelProps={{ shrink: true }}
                      required
                      size="small"
                      InputProps={{
                        startAdornment: <CalendarToday sx={{ mr: 1, color: '#8392ab' }} />,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      select
                      label="Select Route *"
                      name="routeId"
                      value={formik.values.routeId}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.routeId && Boolean(formik.errors.routeId)}
                      helperText={formik.touched.routeId && typeof formik.errors.routeId === 'string' ? formik.errors.routeId : ''}
                      required
                      size="small"
                    >
                      <MenuItem value="">Select Route</MenuItem>
                      {routes.map((route) => (
                        <MenuItem key={route.id} value={route.id}>
                          {route.name} ({route.retailerIds.length} retailers)
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      select
                      label="Select SFA User *"
                      name="sfaUserId"
                      value={formik.values.sfaUserId}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.sfaUserId && Boolean(formik.errors.sfaUserId)}
                      helperText={formik.touched.sfaUserId && typeof formik.errors.sfaUserId === 'string' ? formik.errors.sfaUserId : ''}
                      required
                      size="small"
                    >
                      <MenuItem value="">Select SFA User</MenuItem>
                      {sfaUsers.map((user) => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.name} ({user.role})
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                      <Button
                        variant="outlined"
                        onClick={() => {
                          formik.resetForm();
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
                        {loading ? 'Assigning...' : 'Assign Route'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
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
              View Assignments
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
                    type="date"
                    label="Date"
                    value={searchFilters.date}
                    onChange={(e) => setSearchFilters({ ...searchFilters, date: e.target.value })}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday fontSize="small" />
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
                    <MenuItem value="">All SFA Users</MenuItem>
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
                    label="Route"
                    select
                    value={searchFilters.route}
                    onChange={(e) => setSearchFilters({ ...searchFilters, route: e.target.value })}
                  >
                    <MenuItem value="">All Routes</MenuItem>
                    {routes.map((route) => (
                      <MenuItem key={route.id} value={route.id}>
                        {route.name}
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

      {/* Assignments List Card - Appears below search when search is clicked */}
      {accordionExpanded === 'view' && showSearchResults && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            mb: 1.5,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
              </Box>
            ) : filteredAssignments.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <CalendarToday sx={{ fontSize: 64, color: '#8392ab', mb: 2 }} />
                <Typography variant="body1" sx={{ color: '#8392ab' }}>
                  No route assignments found
                </Typography>
              </Box>
            ) : (
              <DataTable columns={columns} rows={tableData} />
            )}
          </CardContent>
        </Card>
      )}

      {/* Calendar View by SFA User */}
      {accordionExpanded === 'view' && showSearchResults && Object.keys(assignmentsBySFA).length > 0 && (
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
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767' }}>
              Assignments by SFA User
            </Typography>
            {Object.entries(assignmentsBySFA).map(([sfaUserId, userAssignments]) => {
              const user = sfaUsers.find((u) => u.id === sfaUserId);
              const assignments = userAssignments as RouteAssignment[];
              return (
                <Box key={sfaUserId} sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    {user?.name || 'Unknown User'}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {assignments.map((assignment: RouteAssignment) => (
                      <Chip
                        key={assignment.id}
                        label={`${assignment.routeName} - ${new Date(assignment.assignedDate).toLocaleDateString()}`}
                        onDelete={() => handleDelete(assignment.id)}
                        color={getStatusColor(assignment.status) as 'success' | 'warning' | 'default'}
                        sx={{ mb: 1 }}
                      />
                    ))}
                  </Box>
                </Box>
              );
            })}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default RouteAssignmentPage;
