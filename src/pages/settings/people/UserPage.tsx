import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  TextField,
  MenuItem,
  Button,
  Grid,
  IconButton,
  Switch,
  FormControlLabel,
  Checkbox,
  FormGroup,
  FormControl,
  InputLabel,
  Alert,
} from '@mui/material';
import {
  ExpandMore,
  Add,
  Visibility,
  Edit,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  VisibilityOff,
} from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const UserPage = () => {
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [formData, setFormData] = useState({
    userRole: '',
    selectedLocations: [] as string[],
    name: '',
    mobileNo: '',
    alternateMobileNo: '',
    emailId: '',
    loginId: '',
    password: '',
    employeeCode: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // View state
  const [searchFilters, setSearchFilters] = useState({
    type: '',
    userRole: '',
    userName: '',
    mobileNumber: '',
    status: 'All',
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>({});

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleLocationToggle = (locationId: string) => {
    setFormData((prev) => {
      const currentLocations = prev.selectedLocations;
      const newLocations = currentLocations.includes(locationId)
        ? currentLocations.filter((id) => id !== locationId)
        : [...currentLocations, locationId];
      return { ...prev, selectedLocations: newLocations };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    const requiredFields = ['userRole', 'name', 'mobileNo', 'emailId', 'loginId', 'password'];
    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({
      userRole: '',
      selectedLocations: [],
      name: '',
      mobileNo: '',
      alternateMobileNo: '',
      emailId: '',
      loginId: '',
      password: '',
      employeeCode: '',
    });
    setError('');
    setSuccess(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      type: '',
      userRole: '',
      userName: '',
      mobileNumber: '',
      status: 'All',
    });
    setShowSearchResults(false);
  };

  const handleTogglePasswordVisibility = (id: string) => {
    setShowPassword((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    console.log(`Toggling status for ID: ${id} to ${!currentStatus}`);
    // TODO: Implement API call to update status
  };

  const handleEdit = (row: any) => {
    console.log('Edit row:', row);
    // TODO: Navigate to edit page or open edit modal
  };

  // Mock data for dropdowns
  const userRoleOptions = [
    { value: 'admin', label: 'Admin' },
    { value: 'manager', label: 'Manager' },
    { value: 'sales', label: 'Sales' },
    { value: 'user', label: 'User' },
  ];

  const locationOptions = [
    { id: 'loc1', name: 'Location A' },
    { id: 'loc2', name: 'Location B' },
    { id: 'loc3', name: 'Location C' },
    { id: 'loc4', name: 'Location D' },
  ];

  const typeOptions = [
    { value: 'type1', label: 'Type 1' },
    { value: 'type2', label: 'Type 2' },
  ];

  // Mock data for the grid
  const mockUserData = [
    {
      id: '1',
      userRole: 'Admin',
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      mobileNumber: '9876543210',
      locationName: 'Location A',
      locationCode: 'LOC001',
      loginName: 'john_doe',
      password: 'password123',
      status: true,
    },
    {
      id: '2',
      userRole: 'Manager',
      fullName: 'Jane Smith',
      email: 'jane.smith@example.com',
      mobileNumber: '9876543211',
      locationName: 'Location B',
      locationCode: 'LOC002',
      loginName: 'jane_smith',
      password: 'securepass',
      status: false,
    },
    {
      id: '3',
      userRole: 'Sales',
      fullName: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      mobileNumber: '9876543212',
      locationName: 'Location C',
      locationCode: 'LOC003',
      loginName: 'bob_johnson',
      password: 'anotherpassword',
      status: true,
    },
  ];

  const filteredRows = mockUserData.filter((row) => {
    return (
      (searchFilters.type === '' || true) &&
      (searchFilters.userRole === '' || row.userRole === searchFilters.userRole) &&
      (searchFilters.userName === '' || row.fullName.includes(searchFilters.userName)) &&
      (searchFilters.mobileNumber === '' || row.mobileNumber.includes(searchFilters.mobileNumber)) &&
      (searchFilters.status === 'All' || row.status === (searchFilters.status === 'Active'))
    );
  });

  const columns = [
    {
      id: 'sNo',
      label: 'S.No',
      minWidth: 50,
      format: (_value: any, _row: any, index?: number) => {
        if (index === undefined) return '';
        return page * rowsPerPage + index + 1;
      },
    },
    { id: 'userRole', label: 'User Role', minWidth: 120 },
    { id: 'fullName', label: 'Full Name', minWidth: 150 },
    { id: 'email', label: 'Email', minWidth: 180 },
    { id: 'mobileNumber', label: 'Mobile Number', minWidth: 130 },
    { id: 'locationName', label: 'Location Name', minWidth: 150 },
    { id: 'locationCode', label: 'Location Code', minWidth: 120 },
    { id: 'loginName', label: 'Login Name', minWidth: 120 },
    {
      id: 'password',
      label: 'Password',
      minWidth: 120,
      align: 'center' as const,
      format: (value: string, row?: any) => {
        try {
          if (!row || typeof row !== 'object' || !row.id || !showPassword) return null;
          const isVisible = showPassword[row.id] || false;
          return (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="body2" sx={{ mr: 1 }}>
                {isVisible ? value : '********'}
              </Typography>
              <IconButton size="small" onClick={() => handleTogglePasswordVisibility(row.id)}>
                {isVisible ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </IconButton>
            </Box>
          );
        } catch (error) {
          console.error('Error in password format:', error);
          return null;
        }
      },
    },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      align: 'center' as const,
      format: (value: boolean, row?: any) => {
        try {
          if (!row || typeof row !== 'object' || !row.id) return null;
          return (
            <FormControlLabel
              control={
                <Switch
                  checked={value}
                  onChange={() => handleStatusToggle(row.id, value)}
                  name={`status-${row.id}`}
                  color="primary"
                />
              }
              label={value ? 'Active' : 'Inactive'}
              labelPlacement="top"
              sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem', color: '#344767' } }}
            />
          );
        } catch (error) {
          console.error('Error in status format:', error);
          return null;
        }
      },
    },
    {
      id: 'edit',
      label: 'Edit',
      minWidth: 80,
      align: 'center' as const,
      format: (_value: any, row?: any) => {
        try {
          if (!row || typeof row !== 'object' || !row.id) return null;
          return (
            <IconButton size="small" onClick={() => handleEdit(row)} color="info">
              <Edit fontSize="small" />
            </IconButton>
          );
        } catch (error) {
          console.error('Error in edit format:', error);
          return null;
        }
      },
    },
  ];

  const totalRecords = filteredRows.length;

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (newRowsPerPage: number) => {
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };

  const handleJumpToPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(totalRecords / rowsPerPage)) {
      setPage(pageNum - 1);
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          User created successfully!
        </Alert>
      )}

      {/* Create User Accordion - Single Line */}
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
              Create User
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create User Card - Appears below accordion when expanded */}
      {accordionExpanded === 'create' && (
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
            <Box component="form" onSubmit={handleSubmit}>
            {/* Role & Location Selection Section */}
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Role & Location Selection
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="User Role *"
                      select
                      required
                      value={formData.userRole}
                      onChange={(e) => handleInputChange('userRole', e.target.value)}
                    >
                      {userRoleOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl component="fieldset" fullWidth>
                      <InputLabel sx={{ mb: 1, fontSize: '0.875rem' }}>Location List</InputLabel>
                      <FormGroup>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          {locationOptions.map((location) => (
                            <FormControlLabel
                              key={location.id}
                              control={
                                <Checkbox
                                  checked={formData.selectedLocations.includes(location.id)}
                                  onChange={() => handleLocationToggle(location.id)}
                                  size="small"
                                />
                              }
                              label={location.name}
                              sx={{ m: 0 }}
                            />
                          ))}
                        </Box>
                      </FormGroup>
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* User Details Section */}
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  User Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Name *"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Mobile No. *"
                      required
                      value={formData.mobileNo}
                      onChange={(e) => handleInputChange('mobileNo', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Alternate Mobile No."
                      value={formData.alternateMobileNo}
                      onChange={(e) => handleInputChange('alternateMobileNo', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Email ID *"
                      type="email"
                      required
                      value={formData.emailId}
                      onChange={(e) => handleInputChange('emailId', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Login ID *"
                      required
                      value={formData.loginId}
                      onChange={(e) => handleInputChange('loginId', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Password *"
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Employee Code"
                      value={formData.employeeCode}
                      onChange={(e) => handleInputChange('employeeCode', e.target.value)}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Actions */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={handleCancel}
                size="medium"
                sx={{ px: 3, py: 1, fontWeight: 600 }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                size="medium"
                sx={{ px: 3, py: 1, fontWeight: 600 }}
              >
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* View User Accordion - Single Line */}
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
              View User
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Search Card - Appears below accordion when expanded */}
      {accordionExpanded === 'view' && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            mb: showSearchResults ? 1.5 : 1.5,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Type"
                      name="type"
                      select
                      value={searchFilters.type}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="">All</MenuItem>
                      {typeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="User Role"
                      name="userRole"
                      select
                      value={searchFilters.userRole}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="">All</MenuItem>
                      {userRoleOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="User Name"
                      name="userName"
                      select
                      value={searchFilters.userName}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="John Doe">John Doe</MenuItem>
                      <MenuItem value="Jane Smith">Jane Smith</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Mobile Number"
                      name="mobileNumber"
                      value={searchFilters.mobileNumber}
                      onChange={handleSearchChange}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Status"
                      name="status"
                      select
                      value={searchFilters.status}
                      onChange={handleSearchChange}
                      size="small"
                    >
                      <MenuItem value="All">All</MenuItem>
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
              <Button variant="outlined" onClick={handleClearSearch} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSearch} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                Search
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* User List Card - Appears below search when search is clicked */}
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
                <DataTable
                  columns={columns}
                  rows={Array.isArray(filteredRows) ? filteredRows : []}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  totalRows={totalRecords}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Total Records: {totalRecords}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Page Size:
                    </Typography>
                    <TextField
                      select
                      value={rowsPerPage}
                      onChange={(e) => handleChangeRowsPerPage(parseInt(e.target.value, 10))}
                      size="small"
                      sx={{ width: 80 }}
                    >
                      <MenuItem value={10}>10</MenuItem>
                      <MenuItem value={25}>25</MenuItem>
                      <MenuItem value={50}>50</MenuItem>
                      <MenuItem value={100}>100</MenuItem>
                    </TextField>
                    <IconButton onClick={() => setPage(0)} disabled={page === 0}>
                      <FirstPage />
                    </IconButton>
                    <IconButton onClick={() => setPage(prev => Math.max(0, prev - 1))} disabled={page === 0}>
                      <KeyboardArrowLeft />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary">
                      Page {page + 1} of {Math.ceil(totalRecords / rowsPerPage)}
                    </Typography>
                    <IconButton onClick={() => setPage(prev => Math.min(Math.ceil(totalRecords / rowsPerPage) - 1, prev + 1))} disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}>
                      <KeyboardArrowRight />
                    </IconButton>
                    <IconButton onClick={() => setPage(Math.ceil(totalRecords / rowsPerPage) - 1)} disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}>
                      <LastPage />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      Jump to Page:
                    </Typography>
                    <TextField
                      type="number"
                      value={page + 1}
                      onChange={handleJumpToPage}
                      size="small"
                      sx={{ width: 60 }}
                      inputProps={{ min: 1, max: Math.ceil(totalRecords / rowsPerPage) }}
                    />
                  </Box>
                </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default UserPage;
