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

interface StockReportRow {
  id: string;
  type: string;
  name: string;
  code: string;
  parentChannel: string;
  state: string;
  model: string;
  sku: string;
  bin: string;
  quantity: number;
}

const StockReportPage = () => {
  const [filters, setFilters] = useState({
    channelType: '',
    channelName: '',
    state: '',
    closingAsOnDate: '',
    category: '',
    model: '',
    sku: '',
    showZeroQtyRecords: '',
  });
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [jumpToPage, setJumpToPage] = useState('1');

  // Mock data - replace with actual API call
  const mockData: StockReportRow[] = [
    {
      id: '1',
      type: 'Primary',
      name: 'Channel 1',
      code: 'CH001',
      parentChannel: 'Parent CH1',
      state: 'Maharashtra',
      model: 'Model A',
      sku: 'SKU-001',
      bin: 'BIN-001',
      quantity: 150,
    },
    {
      id: '2',
      type: 'Secondary',
      name: 'Channel 2',
      code: 'CH002',
      parentChannel: 'Parent CH2',
      state: 'Gujarat',
      model: 'Model B',
      sku: 'SKU-002',
      bin: 'BIN-002',
      quantity: 200,
    },
  ];

  const totalRecords = mockData.length;

  const columns = [
    { id: 'type', label: 'Type', minWidth: 100 },
    { id: 'name', label: 'Name', minWidth: 150 },
    { id: 'code', label: 'Code', minWidth: 100 },
    { id: 'parentChannel', label: 'Parent Channel', minWidth: 150 },
    { id: 'state', label: 'State', minWidth: 120 },
    { id: 'model', label: 'Model', minWidth: 120 },
    { id: 'sku', label: 'SKU', minWidth: 100 },
    { id: 'bin', label: 'Bin', minWidth: 100 },
    { id: 'quantity', label: 'Quantity', minWidth: 100, align: 'right' as const },
  ];

  const handleSearch = () => {
    // TODO: Replace with actual API call
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setFilters({
      channelType: '',
      channelName: '',
      state: '',
      closingAsOnDate: '',
      category: '',
      model: '',
      sku: '',
      showZeroQtyRecords: '',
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
  const channelTypes = ['Primary', 'Secondary', 'Intermediary'];
  const channelNames = ['Channel 1', 'Channel 2', 'Channel 3'];
  const states = ['Maharashtra', 'Gujarat', 'Karnataka'];
  const categories = ['Category 1', 'Category 2', 'Category 3'];
  const models = ['Model A', 'Model B', 'Model C'];
  const skus = ['SKU-001', 'SKU-002', 'SKU-003'];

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
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Channel Type"
                select
                value={filters.channelType}
                onChange={(e) => setFilters({ ...filters, channelType: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {channelTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Channel Name"
                select
                value={filters.channelName}
                onChange={(e) => setFilters({ ...filters, channelName: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {channelNames.map((name) => (
                  <MenuItem key={name} value={name}>
                    {name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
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
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Closing As On Date"
                type="date"
                value={filters.closingAsOnDate}
                onChange={(e) => setFilters({ ...filters, closingAsOnDate: e.target.value })}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Category"
                select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Model"
                select
                value={filters.model}
                onChange={(e) => setFilters({ ...filters, model: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {models.map((model) => (
                  <MenuItem key={model} value={model}>
                    {model}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="SKU"
                select
                value={filters.sku}
                onChange={(e) => setFilters({ ...filters, sku: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                {skus.map((sku) => (
                  <MenuItem key={sku} value={sku}>
                    {sku}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Show Zero Qty Records"
                select
                value={filters.showZeroQtyRecords}
                onChange={(e) => setFilters({ ...filters, showZeroQtyRecords: e.target.value })}
                size="small"
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </TextField>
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

      {/* Stock Report List Card - Appears after search */}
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

export default StockReportPage;
