import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
} from '@mui/material';
import {
  Search,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';

interface CurrentOwnerRow {
  id: string;
  serialNo: string;
  serialNo2: string;
  skuCode: string;
  skuName: string;
  activationDate: string;
  cartonNo: string;
  salesChannel: string;
  type: string;
  status: string;
  lastUpdatedOn: string;
}

interface TransactionHistoryRow {
  id: string;
  transactionType: string;
  fromChannel: string;
  fromChannelType: string;
  toChannel: string;
  toChannelType: string;
  transactionDate: string;
  skuCode: string;
  refDocumentNo: string;
  createdOn: string;
}

const SerialNumberMovementPage = () => {
  const [serialNo, setSerialNo] = useState('');
  const [showCurrentOwner, setShowCurrentOwner] = useState(false);
  const [selectedSerial, setSelectedSerial] = useState<string | null>(null);
  const [showTransactionHistory, setShowTransactionHistory] = useState(false);
  const [currentOwnerPage, setCurrentOwnerPage] = useState(0);
  const [currentOwnerRowsPerPage, setCurrentOwnerRowsPerPage] = useState(10);
  const [currentOwnerJumpToPage, setCurrentOwnerJumpToPage] = useState('1');
  const [transactionHistoryPage, setTransactionHistoryPage] = useState(0);
  const [transactionHistoryRowsPerPage, setTransactionHistoryRowsPerPage] = useState(10);
  const [transactionHistoryJumpToPage, setTransactionHistoryJumpToPage] = useState('1');

  // Mock data - replace with actual API call
  const currentOwnerData: CurrentOwnerRow[] = [
    {
      id: '1',
      serialNo: 'SN-001',
      serialNo2: 'SN-001-2',
      skuCode: 'SKU-001',
      skuName: 'Product Name 1',
      activationDate: '2024-01-15',
      cartonNo: 'CTN-001',
      salesChannel: 'Channel 1',
      type: 'Primary',
      status: 'Active',
      lastUpdatedOn: '2024-01-20',
    },
    {
      id: '2',
      serialNo: 'SN-002',
      serialNo2: 'SN-002-2',
      skuCode: 'SKU-002',
      skuName: 'Product Name 2',
      activationDate: '2024-01-16',
      cartonNo: '--',
      salesChannel: 'Channel 2',
      type: 'Secondary',
      status: 'Active',
      lastUpdatedOn: '2024-01-21',
    },
  ];

  const transactionHistoryData: TransactionHistoryRow[] = [
    {
      id: '1',
      transactionType: 'Sale',
      fromChannel: 'Channel 1',
      fromChannelType: 'Primary',
      toChannel: 'Retailer 1',
      toChannelType: 'Retailer',
      transactionDate: '2024-01-15',
      skuCode: 'SKU-001',
      refDocumentNo: 'DOC-001',
      createdOn: '2024-01-15',
    },
    {
      id: '2',
      transactionType: 'Transfer',
      fromChannel: 'Channel 2',
      fromChannelType: 'Secondary',
      toChannel: 'Channel 3',
      toChannelType: 'Intermediary',
      transactionDate: '2024-01-16',
      skuCode: 'SKU-002',
      refDocumentNo: 'DOC-002',
      createdOn: '2024-01-16',
    },
  ];

  const currentOwnerTotalRecords = currentOwnerData.length;
  const transactionHistoryTotalRecords = transactionHistoryData.length;

  const currentOwnerColumns = [
    { id: 'serialNo', label: 'Serial No.', minWidth: 120 },
    { id: 'serialNo2', label: 'Serial No. 2', minWidth: 120 },
    { id: 'skuCode', label: 'SKU Code', minWidth: 100 },
    { id: 'skuName', label: 'SKU Name', minWidth: 150 },
    { id: 'activationDate', label: 'Activation Date', minWidth: 120 },
    { id: 'cartonNo', label: 'Carton No.', minWidth: 100 },
    { id: 'salesChannel', label: 'Sales Channel', minWidth: 120 },
    { id: 'type', label: 'Type', minWidth: 100 },
    { id: 'status', label: 'Status', minWidth: 100 },
    { id: 'lastUpdatedOn', label: 'Last Updated On', minWidth: 120 },
  ];

  const transactionHistoryColumns = [
    { id: 'transactionType', label: 'Transaction Type', minWidth: 150 },
    { id: 'fromChannel', label: 'From Channel', minWidth: 120 },
    { id: 'fromChannelType', label: 'From Channel Type', minWidth: 150 },
    { id: 'toChannel', label: 'To Channel', minWidth: 120 },
    { id: 'toChannelType', label: 'To Channel Type', minWidth: 150 },
    { id: 'transactionDate', label: 'Transaction Date', minWidth: 120 },
    { id: 'skuCode', label: 'SKU Code', minWidth: 100 },
    { id: 'refDocumentNo', label: 'Ref Document No.', minWidth: 150 },
    { id: 'createdOn', label: 'Created On', minWidth: 120 },
  ];

  const handleSearch = () => {
    if (!serialNo.trim()) {
      return;
    }
    // TODO: Replace with actual API call
    setShowCurrentOwner(true);
    setCurrentOwnerPage(0);
    setShowTransactionHistory(false);
    setSelectedSerial(null);
  };

  const handleReset = () => {
    setSerialNo('');
    setShowCurrentOwner(false);
    setShowTransactionHistory(false);
    setSelectedSerial(null);
    setCurrentOwnerPage(0);
    setTransactionHistoryPage(0);
  };

  const handleViewTransactionHistory = (row: any) => {
    const currentOwnerRow = row as CurrentOwnerRow;
    setSelectedSerial(currentOwnerRow.serialNo);
    setShowTransactionHistory(true);
    setTransactionHistoryPage(0);
  };

  const handleCurrentOwnerChangePage = (newPage: number) => {
    setCurrentOwnerPage(newPage);
  };

  const handleCurrentOwnerChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentOwnerRowsPerPage(parseInt(event.target.value, 10));
    setCurrentOwnerPage(0);
    setCurrentOwnerJumpToPage('1');
  };

  const handleCurrentOwnerRowsPerPageChange = (rowsPerPage: number) => {
    setCurrentOwnerRowsPerPage(rowsPerPage);
    setCurrentOwnerPage(0);
    setCurrentOwnerJumpToPage('1');
  };

  const handleCurrentOwnerJumpToPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (pageNum >= 1 && pageNum <= Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage)) {
      setCurrentOwnerPage(pageNum - 1);
      setCurrentOwnerJumpToPage(event.target.value);
    }
  };

  const handleTransactionHistoryChangePage = (newPage: number) => {
    setTransactionHistoryPage(newPage);
  };

  const handleTransactionHistoryChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTransactionHistoryRowsPerPage(parseInt(event.target.value, 10));
    setTransactionHistoryPage(0);
    setTransactionHistoryJumpToPage('1');
  };

  const handleTransactionHistoryRowsPerPageChange = (rowsPerPage: number) => {
    setTransactionHistoryRowsPerPage(rowsPerPage);
    setTransactionHistoryPage(0);
    setTransactionHistoryJumpToPage('1');
  };

  const handleTransactionHistoryJumpToPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const pageNum = parseInt(event.target.value, 10);
    if (pageNum >= 1 && pageNum <= Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage)) {
      setTransactionHistoryPage(pageNum - 1);
      setTransactionHistoryJumpToPage(event.target.value);
    }
  };

  return (
    <Box>
      {/* Search Card */}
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
                label="Serial No."
                value={serialNo}
                onChange={(e) => setSerialNo(e.target.value)}
                size="small"
                placeholder="Enter serial number"
              />
            </Grid>
          </Grid>

          {/* Search Actions */}
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleReset}
              size="small"
              sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={!serialNo.trim()}
              size="small"
              sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
            >
              Search
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Current Owner Card - Visible after Search */}
      {showCurrentOwner && (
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
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Current Owner
            </Typography>
            <DataTable
              columns={currentOwnerColumns}
              rows={currentOwnerData}
              page={currentOwnerPage}
              rowsPerPage={currentOwnerRowsPerPage}
              onPageChange={handleCurrentOwnerChangePage}
              onRowsPerPageChange={handleCurrentOwnerRowsPerPageChange}
              totalRows={currentOwnerTotalRecords}
              onView={handleViewTransactionHistory}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
              <Typography variant="body2" color="text.secondary">
                TOTAL RECORDS: {currentOwnerTotalRecords} / {Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) || 1} PAGES
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  SHOW :
                </Typography>
                <TextField
                  select
                  value={currentOwnerRowsPerPage}
                  onChange={handleCurrentOwnerChangeRowsPerPage}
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
                    setCurrentOwnerPage(0);
                    setCurrentOwnerJumpToPage('1');
                  }}
                  disabled={currentOwnerPage === 0}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO FIRST
                </Button>
                <IconButton
                  onClick={() => {
                    setCurrentOwnerPage((prev) => Math.max(0, prev - 1));
                    setCurrentOwnerJumpToPage(String(currentOwnerPage));
                  }}
                  disabled={currentOwnerPage === 0}
                  size="small"
                >
                  <KeyboardArrowLeft />
                </IconButton>
                <Typography variant="body2" color="text.secondary">
                  PAGE {currentOwnerPage + 1}
                </Typography>
                <IconButton
                  onClick={() => {
                    setCurrentOwnerPage((prev) => Math.min(Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) - 1, prev + 1));
                    setCurrentOwnerJumpToPage(String(currentOwnerPage + 2));
                  }}
                  disabled={currentOwnerPage >= Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) - 1}
                  size="small"
                >
                  <KeyboardArrowRight />
                </IconButton>
                <Button
                  variant="text"
                  onClick={() => {
                    const lastPage = Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) - 1;
                    setCurrentOwnerPage(lastPage);
                    setCurrentOwnerJumpToPage(String(lastPage + 1));
                  }}
                  disabled={currentOwnerPage >= Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) - 1}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO LAST
                </Button>
                <TextField
                  type="number"
                  value={currentOwnerJumpToPage}
                  onChange={(e) => {
                    setCurrentOwnerJumpToPage(e.target.value);
                    handleCurrentOwnerJumpToPage(e);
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
                  inputProps={{ min: 1, max: Math.ceil(currentOwnerTotalRecords / currentOwnerRowsPerPage) || 1 }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Transaction History Card - Visible after clicking View */}
      {showTransactionHistory && selectedSerial && (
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
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Transaction History - Serial No: {selectedSerial}
            </Typography>
            <DataTable
              columns={transactionHistoryColumns}
              rows={transactionHistoryData}
              page={transactionHistoryPage}
              rowsPerPage={transactionHistoryRowsPerPage}
              onPageChange={handleTransactionHistoryChangePage}
              onRowsPerPageChange={handleTransactionHistoryRowsPerPageChange}
              totalRows={transactionHistoryTotalRecords}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
              <Typography variant="body2" color="text.secondary">
                TOTAL RECORDS: {transactionHistoryTotalRecords} / {Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) || 1} PAGES
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  SHOW :
                </Typography>
                <TextField
                  select
                  value={transactionHistoryRowsPerPage}
                  onChange={handleTransactionHistoryChangeRowsPerPage}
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
                    setTransactionHistoryPage(0);
                    setTransactionHistoryJumpToPage('1');
                  }}
                  disabled={transactionHistoryPage === 0}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO FIRST
                </Button>
                <IconButton
                  onClick={() => {
                    setTransactionHistoryPage((prev) => Math.max(0, prev - 1));
                    setTransactionHistoryJumpToPage(String(transactionHistoryPage));
                  }}
                  disabled={transactionHistoryPage === 0}
                  size="small"
                >
                  <KeyboardArrowLeft />
                </IconButton>
                <Typography variant="body2" color="text.secondary">
                  PAGE {transactionHistoryPage + 1}
                </Typography>
                <IconButton
                  onClick={() => {
                    setTransactionHistoryPage((prev) => Math.min(Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) - 1, prev + 1));
                    setTransactionHistoryJumpToPage(String(transactionHistoryPage + 2));
                  }}
                  disabled={transactionHistoryPage >= Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) - 1}
                  size="small"
                >
                  <KeyboardArrowRight />
                </IconButton>
                <Button
                  variant="text"
                  onClick={() => {
                    const lastPage = Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) - 1;
                    setTransactionHistoryPage(lastPage);
                    setTransactionHistoryJumpToPage(String(lastPage + 1));
                  }}
                  disabled={transactionHistoryPage >= Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) - 1}
                  sx={{ minWidth: 'auto', px: 1, textTransform: 'none', color: 'text.secondary' }}
                >
                  JUMP TO LAST
                </Button>
                <TextField
                  type="number"
                  value={transactionHistoryJumpToPage}
                  onChange={(e) => {
                    setTransactionHistoryJumpToPage(e.target.value);
                    handleTransactionHistoryJumpToPage(e);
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
                  inputProps={{ min: 1, max: Math.ceil(transactionHistoryTotalRecords / transactionHistoryRowsPerPage) || 1 }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SerialNumberMovementPage;
