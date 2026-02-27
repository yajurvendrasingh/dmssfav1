import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  MenuItem,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Search,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';

interface SalesReportRow {
  id: string;
  date: string;
  from: string;
  to: string;
  invoiceNo: string;
  invoiceDate: string;
  model: string;
  sku: string;
  serial: string;
}

const SaleReportPage = () => {
  const [filters, setFilters] = useState({
    saleType: '',
    state: '',
    serialType: '',
    invoiceNumber: '',
    fromDate: '',
    toDate: '',
  });
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [jumpToPage, setJumpToPage] = useState('1');

  // Mock data - replace with actual API call
  const mockData: SalesReportRow[] = [
    {
      id: '1',
      date: '2024-01-15',
      from: 'Channel 1',
      to: 'Retailer 1',
      invoiceNo: 'INV-001',
      invoiceDate: '2024-01-15',
      model: 'Model A',
      sku: 'SKU-001',
      serial: 'SN-001',
    },
    {
      id: '2',
      date: '2024-01-16',
      from: 'Channel 2',
      to: 'Retailer 2',
      invoiceNo: 'INV-002',
      invoiceDate: '2024-01-16',
      model: 'Model B',
      sku: 'SKU-002',
      serial: '-',
    },
  ];

  const totalRecords = mockData.length;

  const columns = [
    { id: 'date', label: 'Date', minWidth: 120 },
    { id: 'from', label: 'From', minWidth: 150 },
    { id: 'to', label: 'To', minWidth: 150 },
    { id: 'invoiceNo', label: 'Invoice No', minWidth: 120 },
    { id: 'invoiceDate', label: 'Invoice Date', minWidth: 120 },
    { id: 'model', label: 'Model', minWidth: 120 },
    { id: 'sku', label: 'SKU', minWidth: 100 },
    { id: 'serial', label: 'Serial', minWidth: 120 },
  ];

  const handleSearch = () => {
    // TODO: Replace with actual API call
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setFilters({
      saleType: '',
      state: '',
      serialType: '',
      invoiceNumber: '',
      fromDate: '',
      toDate: '',
    });
    setShowSearchResults(false);
    setPage(0);
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    setJumpToPage('1');
  };

  const handleRowsPerPageChange = (rowsPerPage: number) => {
    setRowsPerPage(rowsPerPage);
    setPage(0);
    setJumpToPage('1');
  };

  const handleJumpToPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (pageNum >= 1 && pageNum <= Math.ceil(totalRecords / rowsPerPage)) {
      setPage(pageNum - 1);
      setJumpToPage(event.target.value);
    }
  };

  // Mock dropdown options
  const saleTypes = ['Primary', 'Secondary', 'Intermediary'];
  const states = ['Maharashtra', 'Gujarat', 'Karnataka'];
  const serialTypes = ['With Serial', 'Without Serial'];

  return (
    <Box>
      {/* Search / Filters Card */}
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
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Sale Type"
                select
                value={filters.saleType}
                onChange={(e) => setFilters({ ...filters, saleType: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {saleTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="State"
                select
                value={filters.state}
                onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {states.map((state) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Serial Type"
                select
                value={filters.serialType}
                onChange={(e) => setFilters({ ...filters, serialType: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {serialTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Invoice Number"
                value={filters.invoiceNumber}
                onChange={(e) => setFilters({ ...filters, invoiceNumber: e.target.value })}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="From Date"
                type="date"
                value={filters.fromDate}
                onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="To Date"
                type="date"
                value={filters.toDate}
                onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          {/* Search Actions */}
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleClearSearch}
              size="small"
              sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSearch}
              size="small"
              sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
            >
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Sales Report List Card - Appears after search */}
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
              rows={mockData}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleRowsPerPageChange}
              totalRows={totalRecords}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
              <Typography variant="body2" color="text.secondary">
                TOTAL RECORDS: {totalRecords} / {Math.ceil(totalRecords / rowsPerPage) || 1} PAGES
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  SHOW :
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
                <Button
                  variant="text"
                  onClick={() => {
                    setPage(0);
                    setJumpToPage('1');
                  }}
                  disabled={page === 0}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO FIRST
                </Button>
                <IconButton
                  onClick={() => {
                    setPage((prev) => Math.max(0, prev - 1));
                    setJumpToPage(String(page));
                  }}
                  disabled={page === 0}
                  size="small"
                >
                  <KeyboardArrowLeft />
                </IconButton>
                <Typography variant="body2" color="text.secondary">
                  PAGE {page + 1}
                </Typography>
                <IconButton
                  onClick={() => {
                    setPage((prev) => Math.min(Math.ceil(totalRecords / rowsPerPage) - 1, prev + 1));
                    setJumpToPage(String(page + 2));
                  }}
                  disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}
                  size="small"
                >
                  <KeyboardArrowRight />
                </IconButton>
                <Button
                  variant="text"
                  onClick={() => {
                    const lastPage = Math.ceil(totalRecords / rowsPerPage) - 1;
                    setPage(lastPage);
                    setJumpToPage(String(lastPage + 1));
                  }}
                  disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO LAST
                </Button>
                <TextField
                  type="number"
                  value={jumpToPage}
                  onChange={(e) => {
                    setJumpToPage(e.target.value);
                    handleJumpToPage(e);
                  }}
                  size="small"
                  placeholder="JUMP TO PAGE"
                  sx={{ width: 120 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" edge="end">
                          <Search fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  inputProps={{ min: 1, max: Math.ceil(totalRecords / rowsPerPage) || 1 }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SaleReportPage;
