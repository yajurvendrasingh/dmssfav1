import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  Grid,
  IconButton,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Edit,
  InfoOutlined,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const ViewRetailerPage = () => {
  const [searchFilters, setSearchFilters] = useState({
    salesChannel: '',
    state: '',
    retailerCode: '',
    retailerName: '',
    status: 'All',
  });
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    console.log('Searching with filters:', searchFilters);
    // TODO: Implement actual search logic and API call
  };

  const handleClearSearch = () => {
    setSearchFilters({
      salesChannel: '',
      state: '',
      retailerCode: '',
      retailerName: '',
      status: 'All',
    });
  };

  const handleTogglePasswordVisibility = (id: string) => {
    setShowPassword((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    console.log(`Toggling status for ID: ${id} to ${!currentStatus}`);
    // TODO: Implement API call to update status
  };

  const handleViewDetails = (row: any) => {
    console.log('View details for:', row);
    // TODO: Navigate to a detailed view page or open a modal
  };

  const handleEdit = (row: any) => {
    console.log('Edit row:', row);
    // TODO: Navigate to edit page or open edit modal
  };

  // Mock data for dropdowns
  const salesChannels = [
    { value: 'sc1', label: 'Sales Channel 1' },
    { value: 'sc2', label: 'Sales Channel 2' },
  ];
  const states = [
    { value: 'state1', label: 'State 1' },
    { value: 'state2', label: 'State 2' },
  ];
  const retailerCodes = [
    { value: 'code1', label: 'R001' },
    { value: 'code2', label: 'R002' },
  ];
  const retailerNames = [
    { value: 'name1', label: 'Retailer Name 1' },
    { value: 'name2', label: 'Retailer Name 2' },
  ];

  // Mock data for the grid
  const mockRetailerData = [
    {
      id: '1',
      retailerCode: 'R001',
      retailerName: 'Retailer A',
      parentRetailer: 'Parent Retailer X',
      state: 'State 1',
      city: 'City 1',
      loginId: 'retailer_a_login',
      password: 'password123',
      nd: 'ND001',
      channel: 'Channel 1',
      channelCode: 'CH001',
      mobile: '9876543210',
      status: true,
    },
    {
      id: '2',
      retailerCode: 'R002',
      retailerName: 'Retailer B',
      parentRetailer: 'Parent Retailer Y',
      state: 'State 2',
      city: 'City 2',
      loginId: 'retailer_b_login',
      password: 'securepass',
      nd: 'ND002',
      channel: 'Channel 2',
      channelCode: 'CH002',
      mobile: '9876543211',
      status: false,
    },
    {
      id: '3',
      retailerCode: 'R003',
      retailerName: 'Retailer C',
      parentRetailer: 'Parent Retailer X',
      state: 'State 1',
      city: 'City 3',
      loginId: 'retailer_c_login',
      password: 'anotherpassword',
      nd: 'ND003',
      channel: 'Channel 1',
      channelCode: 'CH001',
      mobile: '9876543212',
      status: true,
    },
    {
      id: '4',
      retailerCode: 'R004',
      retailerName: 'Retailer D',
      parentRetailer: 'Parent Retailer Z',
      state: 'State 3',
      city: 'City 4',
      loginId: 'retailer_d_login',
      password: 'testpassword',
      nd: 'ND004',
      channel: 'Channel 3',
      channelCode: 'CH003',
      mobile: '9876543213',
      status: true,
    },
    {
      id: '5',
      retailerCode: 'R005',
      retailerName: 'Retailer E',
      parentRetailer: 'Parent Retailer Y',
      state: 'State 2',
      city: 'City 5',
      loginId: 'retailer_e_login',
      password: 'easypassword',
      nd: 'ND005',
      channel: 'Channel 2',
      channelCode: 'CH002',
      mobile: '9876543214',
      status: false,
    },
  ];

  const filteredRows = mockRetailerData.filter((row) => {
    return (
      (searchFilters.salesChannel === '' || row.channelCode.includes(searchFilters.salesChannel)) &&
      (searchFilters.state === '' || row.state === searchFilters.state) &&
      (searchFilters.retailerCode === '' || row.retailerCode.includes(searchFilters.retailerCode)) &&
      (searchFilters.retailerName === '' || row.retailerName.includes(searchFilters.retailerName)) &&
      (searchFilters.status === 'All' || row.status === (searchFilters.status === 'Active'))
    );
  });

  const columns = [
    {
      id: 'sNo',
      label: 'S.No',
      minWidth: 50,
      format: (_value: any, _row?: any, index?: number) => (index !== undefined ? page * rowsPerPage + index + 1 : 0),
    },
    { id: 'retailerCode', label: 'Retailer Code', minWidth: 120 },
    { id: 'retailerName', label: 'Retailer Name', minWidth: 150 },
    { id: 'parentRetailer', label: 'Parent Retailer', minWidth: 150 },
    { id: 'state', label: 'State', minWidth: 100 },
    { id: 'city', label: 'City', minWidth: 100 },
    { id: 'loginId', label: 'Login ID', minWidth: 150 },
    {
      id: 'password',
      label: 'Password',
      minWidth: 120,
      align: 'center' as const,
      format: (value: string, row?: any) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="body2" sx={{ mr: 1 }}>
            {row && showPassword[row.id] ? value : '********'}
          </Typography>
          <IconButton size="small" onClick={() => row && handleTogglePasswordVisibility(row.id)}>
            {row && showPassword[row.id] ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
          </IconButton>
        </Box>
      ),
    },
    { id: 'nd', label: 'ND', minWidth: 80 },
    { id: 'channel', label: 'Channel', minWidth: 120 },
    { id: 'channelCode', label: 'Channel Code', minWidth: 120 },
    { id: 'mobile', label: 'Mobile', minWidth: 120 },
    {
      id: 'details',
      label: 'Details',
      minWidth: 80,
      align: 'center' as const,
      format: (_value: any, row?: any) => (
        <IconButton size="small" onClick={() => row && handleViewDetails(row)} color="primary">
          <InfoOutlined fontSize="small" />
        </IconButton>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      align: 'center' as const,
      format: (value: boolean, row?: any) => (
        <FormControlLabel
          control={
            <Switch
              checked={value}
              onChange={() => row && handleStatusToggle(row.id, value)}
              name={row ? `status-${row.id}` : 'status'}
              color="primary"
            />
          }
          label={value ? 'Active' : 'Inactive'}
          labelPlacement="top"
          sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem', color: '#344767' } }}
        />
      ),
    },
    {
      id: 'edit',
      label: 'Edit',
      minWidth: 80,
      align: 'center' as const,
      format: (_value: any, row?: any) => (
        <IconButton size="small" onClick={() => row && handleEdit(row)} color="info">
          <Edit fontSize="small" />
        </IconButton>
      ),
    },
  ];

  const totalRecords = filteredRows.length;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleRowsPerPageChange = (rowsPerPage: number) => {
    setRowsPerPage(rowsPerPage);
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
      <Card elevation={0} sx={{ border: 'none', borderRadius: 2, boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)', mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
            Search
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Sales Channel"
                name="salesChannel"
                select
                value={searchFilters.salesChannel}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {salesChannels.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="State"
                name="state"
                select
                value={searchFilters.state}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {states.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Retailer Code"
                name="retailerCode"
                select
                value={searchFilters.retailerCode}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {retailerCodes.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Retailer Name"
                name="retailerName"
                select
                value={searchFilters.retailerName}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {retailerNames.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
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
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
            <Button variant="outlined" onClick={handleClearSearch}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleSearch}>
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 'none', borderRadius: 2, boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)' }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
            Retailer List
          </Typography>
          <DataTable
            columns={columns}
            rows={filteredRows}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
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
                onChange={handleChangeRowsPerPage}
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
    </Box>
  );
};

export default ViewRetailerPage;

