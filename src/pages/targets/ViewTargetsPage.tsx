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
} from '@mui/material';
import {
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';

interface TargetRow {
  id: string;
  targetName: string;
  targetFor: string;
  targetForName: string;
  targetFrom: string;
  targetTo: string;
  targetCategory: string;
  targetType: string;
  targetBasedOn: string;
  target: number;
}

const ViewTargetsPage = () => {
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    targetFor: '',
    targetName: '',
    targetCategory: '',
    fromDate: '',
    toDate: '',
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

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
      targetFor: '',
      targetName: '',
      targetCategory: '',
      fromDate: '',
      toDate: '',
    });
    setShowSearchResults(false);
  };

  // Mock data for dropdowns
  const targetForOptions = [
    { value: 'user', label: 'User' },
    { value: 'channel', label: 'Channel' },
    { value: 'retailer', label: 'Retailer' },
    { value: 'product', label: 'Product' },
  ];
  const targetNameOptions = [
    { value: 'target1', label: 'Target 1' },
    { value: 'target2', label: 'Target 2' },
  ];
  const targetCategoryOptions = [
    { value: 'sales', label: 'Sales' },
    { value: 'volume', label: 'Volume' },
    { value: 'revenue', label: 'Revenue' },
  ];

  // Mock data for the grid
  const mockTargetData: TargetRow[] = [
    {
      id: '1',
      targetName: 'Q1 Sales Target',
      targetFor: 'User',
      targetForName: 'John Doe',
      targetFrom: '2024-01-01',
      targetTo: '2024-03-31',
      targetCategory: 'Sales',
      targetType: 'Quarterly',
      targetBasedOn: 'Value',
      target: 1000000,
    },
    {
      id: '2',
      targetName: 'Monthly Volume Target',
      targetFor: 'Channel',
      targetForName: 'Channel A',
      targetFrom: '2024-02-01',
      targetTo: '2024-02-29',
      targetCategory: 'Volume',
      targetType: 'Monthly',
      targetBasedOn: 'Volume',
      target: 5000,
    },
    {
      id: '3',
      targetName: 'Annual Revenue Target',
      targetFor: 'Retailer',
      targetForName: 'Retailer B',
      targetFrom: '2024-01-01',
      targetTo: '2024-12-31',
      targetCategory: 'Revenue',
      targetType: 'Yearly',
      targetBasedOn: 'Value',
      target: 5000000,
    },
    {
      id: '4',
      targetName: 'Product Sales Target',
      targetFor: 'Product',
      targetForName: 'Product X',
      targetFrom: '2024-03-01',
      targetTo: '2024-03-31',
      targetCategory: 'Sales',
      targetType: 'Monthly',
      targetBasedOn: 'Quantity',
      target: 10000,
    },
    {
      id: '5',
      targetName: 'Q2 Sales Target',
      targetFor: 'User',
      targetForName: 'Jane Smith',
      targetFrom: '2024-04-01',
      targetTo: '2024-06-30',
      targetCategory: 'Sales',
      targetType: 'Quarterly',
      targetBasedOn: 'Value',
      target: 1500000,
    },
  ];

  const filteredRows = mockTargetData.filter((row) => {
    return (
      (searchFilters.targetFor === '' || row.targetFor === searchFilters.targetFor) &&
      (searchFilters.targetName === '' || row.targetName.includes(searchFilters.targetName)) &&
      (searchFilters.targetCategory === '' || row.targetCategory === searchFilters.targetCategory) &&
      (searchFilters.fromDate === '' || row.targetFrom >= searchFilters.fromDate) &&
      (searchFilters.toDate === '' || row.targetTo <= searchFilters.toDate)
    );
  });

  const columns = [
    {
      id: 'sNo',
      label: 'S.No',
      minWidth: 50,
      format: (_value: any, _row?: any, index?: number) => (index !== undefined ? page * rowsPerPage + index + 1 : 0),
    },
    { id: 'targetName', label: 'Target Name', minWidth: 150 },
    { id: 'targetFor', label: 'Target For', minWidth: 100 },
    { id: 'targetForName', label: 'Target For Name', minWidth: 150 },
    { id: 'targetFrom', label: 'Target From', minWidth: 120 },
    { id: 'targetTo', label: 'Target To', minWidth: 120 },
    { id: 'targetCategory', label: 'Target Category', minWidth: 120 },
    { id: 'targetType', label: 'Target Type', minWidth: 100 },
    { id: 'targetBasedOn', label: 'Target Based On', minWidth: 120 },
    {
      id: 'target',
      label: 'Target',
      minWidth: 120,
      align: 'right' as const,
      format: (value: number) => value.toLocaleString(),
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
      {/* Search Card - Appears below accordion when expanded */}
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
                label="Target For *"
                name="targetFor"
                select
                required
                value={searchFilters.targetFor}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {targetForOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Target Name"
                name="targetName"
                select
                value={searchFilters.targetName}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {targetNameOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Target Category"
                name="targetCategory"
                select
                value={searchFilters.targetCategory}
                onChange={handleSearchChange}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {targetCategoryOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="From Date"
                name="fromDate"
                type="date"
                value={searchFilters.fromDate}
                onChange={handleSearchChange}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="To Date"
                name="toDate"
                type="date"
                value={searchFilters.toDate}
                onChange={handleSearchChange}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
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

      {/* Target List Card - Appears below search when search is clicked */}
      {showSearchResults && (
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
      )}
    </Box>
  );
};

export default ViewTargetsPage;
