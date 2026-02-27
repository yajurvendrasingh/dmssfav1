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
  Tooltip,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Edit,
  Search as SearchIcon,
  Cancel as CancelIcon,
  FirstPage,
  LastPage,
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';

interface SalesChannelRow {
  id: string;
  sNo: number;
  channelType: string;
  channelCode: string;
  channelName: string;
  parent: string;
  reportingHierarchy: string;
  email: string;
  loginId: string;
  password: string;
  backDays: number;
  status: boolean;
}

const ViewSalesChannelPage = () => {
  const [searchFilters, setSearchFilters] = useState({
    salesChannelType: '',
    state: '',
    salesChannelCode: '',
    salesChannelName: '',
    status: 'all', // all, active, inactive
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [passwordVisibility, setPasswordVisibility] = useState<{ [key: string]: boolean }>({});
  const [jumpToPage, setJumpToPage] = useState('');

  // Mock data - replace with actual API call
  const mockData: SalesChannelRow[] = [
    {
      id: '1',
      sNo: 1,
      channelType: 'Primary',
      channelCode: 'CH001',
      channelName: 'Sales Channel 1',
      parent: 'Parent Channel 1',
      reportingHierarchy: 'Hierarchy A',
      email: 'channel1@example.com',
      loginId: 'user001',
      password: 'password123',
      backDays: 30,
      status: true,
    },
    {
      id: '2',
      sNo: 2,
      channelType: 'Secondary',
      channelCode: 'CH002',
      channelName: 'Sales Channel 2',
      parent: 'Parent Channel 2',
      reportingHierarchy: 'Hierarchy B',
      email: 'channel2@example.com',
      loginId: 'user002',
      password: 'password456',
      backDays: 45,
      status: false,
    },
    {
      id: '3',
      sNo: 3,
      channelType: 'Primary',
      channelCode: 'CH003',
      channelName: 'Sales Channel 3',
      parent: 'Parent Channel 1',
      reportingHierarchy: 'Hierarchy A',
      email: 'channel3@example.com',
      loginId: 'user003',
      password: 'password789',
      backDays: 60,
      status: true,
    },
  ];

  const [data, setData] = useState<SalesChannelRow[]>(mockData);

  const handleFilterChange = (field: string, value: string) => {
    setSearchFilters({ ...searchFilters, [field]: value });
  };

  const handleSearch = () => {
    // TODO: Implement actual search logic
    console.log('Searching with filters:', searchFilters);
    // Filter data based on search criteria
    let filtered = [...mockData];
    
    if (searchFilters.salesChannelType) {
      filtered = filtered.filter(item => item.channelType === searchFilters.salesChannelType);
    }
    if (searchFilters.salesChannelCode) {
      filtered = filtered.filter(item => item.channelCode === searchFilters.salesChannelCode);
    }
    if (searchFilters.salesChannelName) {
      filtered = filtered.filter(item => 
        item.channelName.toLowerCase().includes(searchFilters.salesChannelName.toLowerCase())
      );
    }
    if (searchFilters.status !== 'all') {
      filtered = filtered.filter(item => 
        searchFilters.status === 'active' ? item.status : !item.status
      );
    }
    
    setData(filtered);
    setPage(0);
  };

  const handleCancel = () => {
    setSearchFilters({
      salesChannelType: '',
      state: '',
      salesChannelCode: '',
      salesChannelName: '',
      status: 'all',
    });
    setData(mockData);
    setPage(0);
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    setData(data.map(item => 
      item.id === id ? { ...item, status: !currentStatus } : item
    ));
  };

  const togglePasswordVisibility = (id: string) => {
    setPasswordVisibility(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleViewDetails = (row: SalesChannelRow) => {
    // TODO: Implement view details modal/page
    console.log('View details for:', row);
  };

  const handleEdit = (row: SalesChannelRow) => {
    // TODO: Implement edit functionality
    console.log('Edit:', row);
  };



  const handleFirstPage = () => {
    setPage(0);
  };

  const handleLastPage = () => {
    setPage(Math.max(0, Math.ceil(data.length / rowsPerPage) - 1));
  };

  const handlePreviousPage = () => {
    setPage(prev => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setPage(prev => Math.min(Math.ceil(data.length / rowsPerPage) - 1, prev + 1));
  };

  const handleJumpToPage = () => {
    const pageNum = parseInt(jumpToPage, 10);
    if (pageNum > 0 && pageNum <= Math.ceil(data.length / rowsPerPage)) {
      setPage(pageNum - 1);
      setJumpToPage('');
    }
  };

  const displayedRows = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      {/* Search Section */}
      <Card
        elevation={0}
        sx={{
          border: 'none',
          borderRadius: 2,
          mb: 3,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#344767', fontSize: '1rem' }}>
            Search
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={2.4}>
              <TextField
                fullWidth
                select
                label="Sales Channel Type"
                value={searchFilters.salesChannelType}
                onChange={(e) => handleFilterChange('salesChannelType', e.target.value)}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Primary">Primary</MenuItem>
                <MenuItem value="Secondary">Secondary</MenuItem>
                <MenuItem value="Tertiary">Tertiary</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <TextField
                fullWidth
                select
                label="State"
                value={searchFilters.state}
                onChange={(e) => handleFilterChange('state', e.target.value)}
                size="small"
              >
                <MenuItem value="">All States</MenuItem>
                <MenuItem value="state1">State 1</MenuItem>
                <MenuItem value="state2">State 2</MenuItem>
                <MenuItem value="state3">State 3</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <TextField
                fullWidth
                select
                label="Sales Channel Code"
                value={searchFilters.salesChannelCode}
                onChange={(e) => handleFilterChange('salesChannelCode', e.target.value)}
                size="small"
              >
                <MenuItem value="">All Codes</MenuItem>
                <MenuItem value="CH001">CH001</MenuItem>
                <MenuItem value="CH002">CH002</MenuItem>
                <MenuItem value="CH003">CH003</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <TextField
                fullWidth
                select
                label="Sales Channel Name"
                value={searchFilters.salesChannelName}
                onChange={(e) => handleFilterChange('salesChannelName', e.target.value)}
                size="small"
              >
                <MenuItem value="">All Names</MenuItem>
                <MenuItem value="Sales Channel 1">Sales Channel 1</MenuItem>
                <MenuItem value="Sales Channel 2">Sales Channel 2</MenuItem>
                <MenuItem value="Sales Channel 3">Sales Channel 3</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <TextField
                fullWidth
                select
                label="Status"
                value={searchFilters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                size="small"
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          {/* Search Actions */}
          <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              startIcon={<CancelIcon />}
              onClick={handleCancel}
              sx={{
                textTransform: 'none',
                borderColor: '#dee2e6',
                color: '#344767',
                '&:hover': {
                  borderColor: '#dee2e6',
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              onClick={handleSearch}
              sx={{
                textTransform: 'none',
                background: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
                '&:hover': {
                  background: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
                },
              }}
            >
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Channel List Grid */}
      <Card
        elevation={0}
        sx={{
          border: 'none',
          borderRadius: 2,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>S.No</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Channel Type</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Channel Code</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Channel Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Parent</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Reporting Hierarchy</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Login ID</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Password</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Back Days</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Details</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#f6f9fc', color: '#8898aa', fontSize: '0.875rem', textTransform: 'uppercase' }}>Edit</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedRows.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={13} align="center" sx={{ py: 6 }}>
                      <Typography variant="body2" sx={{ color: '#8392ab' }}>
                        No data available
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedRows.map((row) => (
                    <TableRow
                      key={row.id}
                      hover
                      sx={{
                        '&:hover': {
                          bgcolor: 'rgba(0, 0, 0, 0.03)',
                        },
                        transition: 'background-color 0.2s ease-in-out',
                      }}
                    >
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.sNo}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.channelType}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.channelCode}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.channelName}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.parent}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.reportingHierarchy}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.email}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.loginId}</TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                            {passwordVisibility[row.id] ? row.password : '••••••••'}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => togglePasswordVisibility(row.id)}
                            sx={{
                              color: '#8392ab',
                              '&:hover': {
                                bgcolor: 'rgba(0, 0, 0, 0.04)',
                              },
                            }}
                          >
                            {passwordVisibility[row.id] ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: '#525f7f', fontSize: '0.875rem' }}>{row.backDays}</TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewDetails(row)}
                            sx={{
                              color: '#5e72e4',
                              '&:hover': {
                                bgcolor: 'rgba(94, 114, 228, 0.08)',
                              },
                            }}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                      <TableCell align="center">
                        <Switch
                          checked={row.status}
                          onChange={() => handleStatusToggle(row.id, row.status)}
                          size="small"
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': {
                              color: '#2dce89',
                            },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                              backgroundColor: '#2dce89',
                            },
                          }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(row)}
                            sx={{
                              color: '#11cdef',
                              '&:hover': {
                                bgcolor: 'rgba(17, 205, 239, 0.08)',
                              },
                            }}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Enhanced Pagination */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderTop: '1px solid #e9ecef',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2" sx={{ color: '#8392ab', fontSize: '0.875rem' }}>
                Total Records: <strong style={{ color: '#344767' }}>{data.length}</strong>
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ color: '#8392ab', fontSize: '0.875rem' }}>
                  Page Size:
                </Typography>
                <TextField
                  select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(0);
                  }}
                  size="small"
                  sx={{ minWidth: 80 }}
                  SelectProps={{
                    sx: { fontSize: '0.875rem' },
                  }}
                >
                  <MenuItem value={10}>10</MenuItem>
                  <MenuItem value={25}>25</MenuItem>
                  <MenuItem value={50}>50</MenuItem>
                  <MenuItem value={100}>100</MenuItem>
                </TextField>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title="First Page">
                <IconButton
                  onClick={handleFirstPage}
                  disabled={page === 0}
                  size="small"
                  sx={{
                    color: page === 0 ? '#cbd5e0' : '#8392ab',
                    '&:hover': {
                      bgcolor: 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <FirstPage />
                </IconButton>
              </Tooltip>
              <Tooltip title="Previous Page">
                <IconButton
                  onClick={handlePreviousPage}
                  disabled={page === 0}
                  size="small"
                  sx={{
                    color: page === 0 ? '#cbd5e0' : '#8392ab',
                    '&:hover': {
                      bgcolor: 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <ChevronLeft />
                </IconButton>
              </Tooltip>
              <Typography variant="body2" sx={{ color: '#344767', fontSize: '0.875rem', mx: 1 }}>
                Page {page + 1} of {Math.ceil(data.length / rowsPerPage) || 1}
              </Typography>
              <Tooltip title="Next Page">
                <IconButton
                  onClick={handleNextPage}
                  disabled={page >= Math.ceil(data.length / rowsPerPage) - 1}
                  size="small"
                  sx={{
                    color: page >= Math.ceil(data.length / rowsPerPage) - 1 ? '#cbd5e0' : '#8392ab',
                    '&:hover': {
                      bgcolor: 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <ChevronRight />
                </IconButton>
              </Tooltip>
              <Tooltip title="Last Page">
                <IconButton
                  onClick={handleLastPage}
                  disabled={page >= Math.ceil(data.length / rowsPerPage) - 1}
                  size="small"
                  sx={{
                    color: page >= Math.ceil(data.length / rowsPerPage) - 1 ? '#cbd5e0' : '#8392ab',
                    '&:hover': {
                      bgcolor: 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <LastPage />
                </IconButton>
              </Tooltip>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ color: '#8392ab', fontSize: '0.875rem' }}>
                Jump to Page:
              </Typography>
              <TextField
                type="number"
                value={jumpToPage}
                onChange={(e) => setJumpToPage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleJumpToPage();
                  }
                }}
                size="small"
                sx={{ width: 80 }}
                inputProps={{
                  min: 1,
                  max: Math.ceil(data.length / rowsPerPage),
                  style: { fontSize: '0.875rem', textAlign: 'center' },
                }}
              />
              <Button
                variant="outlined"
                size="small"
                onClick={handleJumpToPage}
                sx={{
                  textTransform: 'none',
                  fontSize: '0.75rem',
                  borderColor: '#dee2e6',
                  color: '#344767',
                  '&:hover': {
                    borderColor: '#dee2e6',
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                  },
                }}
              >
                Go
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ViewSalesChannelPage;
