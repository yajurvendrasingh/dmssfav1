import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Grid,
  Button,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const LeadReportPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const leads = [
    {
      id: '1',
      prospect: 'ABC Retail Store',
      product: 'Product A',
      expectedValue: '₹50,000',
      stage: 'Qualified',
      owner: 'John Doe',
      createdDate: '2024-01-10',
      expectedClosure: '2024-02-15',
    },
    {
      id: '2',
      prospect: 'XYZ Trading',
      product: 'Product B',
      expectedValue: '₹75,000',
      stage: 'In Discussion',
      owner: 'Jane Smith',
      createdDate: '2024-01-08',
      expectedClosure: '2024-02-20',
    },
    {
      id: '3',
      prospect: 'Premium Electronics',
      product: 'Product C',
      expectedValue: '₹1,20,000',
      stage: 'Won',
      owner: 'Mike Johnson',
      createdDate: '2024-01-05',
      expectedClosure: '2024-01-25',
    },
    {
      id: '4',
      prospect: 'Global Distributors',
      product: 'Product A',
      expectedValue: '₹90,000',
      stage: 'Negotiation',
      owner: 'Sarah Williams',
      createdDate: '2024-01-12',
      expectedClosure: '2024-02-28',
    },
    {
      id: '5',
      prospect: 'Metro Retail Chain',
      product: 'Product B',
      expectedValue: '₹2,00,000',
      stage: 'New',
      owner: 'John Doe',
      createdDate: '2024-01-15',
      expectedClosure: '2024-03-15',
    },
    {
      id: '6',
      prospect: 'City Mart',
      product: 'Product C',
      expectedValue: '₹65,000',
      stage: 'Qualified',
      owner: 'Jane Smith',
      createdDate: '2024-01-09',
      expectedClosure: '2024-02-10',
    },
    {
      id: '7',
      prospect: 'Super Value Stores',
      product: 'Product A',
      expectedValue: '₹1,50,000',
      stage: 'In Discussion',
      owner: 'Mike Johnson',
      createdDate: '2024-01-11',
      expectedClosure: '2024-02-25',
    },
    {
      id: '8',
      prospect: 'Prime Wholesale',
      product: 'Product B',
      expectedValue: '₹85,000',
      stage: 'Negotiation',
      owner: 'Sarah Williams',
      createdDate: '2024-01-07',
      expectedClosure: '2024-02-18',
    },
    {
      id: '9',
      prospect: 'Elite Trading Co.',
      product: 'Product C',
      expectedValue: '₹1,10,000',
      stage: 'Qualified',
      owner: 'John Doe',
      createdDate: '2024-01-13',
      expectedClosure: '2024-03-01',
    },
    {
      id: '10',
      prospect: 'Best Buy Retail',
      product: 'Product A',
      expectedValue: '₹95,000',
      stage: 'New',
      owner: 'Jane Smith',
      createdDate: '2024-01-14',
      expectedClosure: '2024-03-20',
    },
  ];

  const columns = [
    { id: 'prospect', label: 'Prospect', minWidth: 150 },
    { id: 'product', label: 'Product', minWidth: 120 },
    { id: 'expectedValue', label: 'Expected Value', minWidth: 120 },
    { id: 'stage', label: 'Stage', minWidth: 120 },
    { id: 'owner', label: 'Owner', minWidth: 120 },
    { id: 'createdDate', label: 'Created Date', minWidth: 120 },
    { id: 'expectedClosure', label: 'Expected Closure', minWidth: 140 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Lead Report
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Generate and view lead reports
        </Typography>
      </Box>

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
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Stage"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Stages</MenuItem>
                <MenuItem value="new">New</MenuItem>
                <MenuItem value="qualified">Qualified</MenuItem>
                <MenuItem value="discussion">In Discussion</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Owner"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Owners</MenuItem>
                <MenuItem value="john">John Doe</MenuItem>
                <MenuItem value="jane">Jane Smith</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="date"
                label="From Date"
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <Button
                variant="contained"
                startIcon={<Search />}
                fullWidth
                sx={{
                  bgcolor: '#5e72e4',
                  '&:hover': { bgcolor: '#4c63d2' },
                  textTransform: 'none',
                  height: '40px',
                }}
              >
                Search
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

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
            rows={leads}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(newPage: number) => setPage(newPage)}
            onRowsPerPageChange={(rowsPerPage: number) => setRowsPerPage(rowsPerPage)}
          />
        </CardContent>
      </Card>
    </Box>
  );
};

export default LeadReportPage;

