import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material';
import { Add, Search } from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const MyLeadsPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const leads = [
    {
      id: '1',
      prospect: 'ABC Retail Store',
      product: 'Product A',
      expectedValue: '₹50,000',
      stage: 'Qualified',
      probability: '60%',
      expectedClosure: '2024-02-15',
      owner: 'John Doe',
    },
    {
      id: '2',
      prospect: 'XYZ Trading',
      product: 'Product B',
      expectedValue: '₹75,000',
      stage: 'In Discussion',
      probability: '40%',
      expectedClosure: '2024-02-20',
      owner: 'John Doe',
    },
    {
      id: '3',
      prospect: 'Premium Electronics',
      product: 'Product C',
      expectedValue: '₹1,20,000',
      stage: 'Won',
      probability: '100%',
      expectedClosure: '2024-01-25',
      owner: 'John Doe',
    },
    {
      id: '4',
      prospect: 'Global Distributors',
      product: 'Product A',
      expectedValue: '₹90,000',
      stage: 'Negotiation',
      probability: '75%',
      expectedClosure: '2024-02-28',
      owner: 'John Doe',
    },
    {
      id: '5',
      prospect: 'Metro Retail Chain',
      product: 'Product B',
      expectedValue: '₹2,00,000',
      stage: 'New',
      probability: '20%',
      expectedClosure: '2024-03-15',
      owner: 'John Doe',
    },
    {
      id: '6',
      prospect: 'City Mart',
      product: 'Product C',
      expectedValue: '₹65,000',
      stage: 'Qualified',
      probability: '55%',
      expectedClosure: '2024-02-10',
      owner: 'John Doe',
    },
    {
      id: '7',
      prospect: 'Super Value Stores',
      product: 'Product A',
      expectedValue: '₹1,50,000',
      stage: 'In Discussion',
      probability: '45%',
      expectedClosure: '2024-02-25',
      owner: 'John Doe',
    },
    {
      id: '8',
      prospect: 'Prime Wholesale',
      product: 'Product B',
      expectedValue: '₹85,000',
      stage: 'Negotiation',
      probability: '70%',
      expectedClosure: '2024-02-18',
      owner: 'John Doe',
    },
    {
      id: '9',
      prospect: 'Elite Trading Co.',
      product: 'Product C',
      expectedValue: '₹1,10,000',
      stage: 'Qualified',
      probability: '60%',
      expectedClosure: '2024-03-01',
      owner: 'John Doe',
    },
    {
      id: '10',
      prospect: 'Best Buy Retail',
      product: 'Product A',
      expectedValue: '₹95,000',
      stage: 'New',
      probability: '25%',
      expectedClosure: '2024-03-20',
      owner: 'John Doe',
    },
  ];

  const columns = [
    { id: 'prospect', label: 'Prospect', minWidth: 150 },
    { id: 'product', label: 'Product', minWidth: 120 },
    { id: 'expectedValue', label: 'Expected Value', minWidth: 120 },
    { id: 'stage', label: 'Stage', minWidth: 120 },
    { id: 'probability', label: 'Probability', minWidth: 100 },
    { id: 'expectedClosure', label: 'Expected Closure', minWidth: 140 },
    { 
      id: 'actions', 
      label: 'Actions', 
      minWidth: 120,
      format: (_value: unknown, row: any) => (
        row.stage === 'Won' ? (
          <Button
            size="small"
            variant="outlined"
            onClick={() => navigate(`/sfa/leads/convert/${row.id}`)}
            sx={{ textTransform: 'none' }}
          >
            Convert
          </Button>
        ) : null
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.25 }}>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
            My Leads
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/sfa/leads/create')}
            sx={{
              bgcolor: '#5e72e4',
              '&:hover': { bgcolor: '#4c63d2' },
              textTransform: 'none',
            }}
          >
            Create Lead
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Manage and track your leads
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
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="small"
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: '#8392ab' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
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
                <MenuItem value="negotiation">Negotiation</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                label="Product"
                defaultValue=""
                size="small"
              >
                <MenuItem value="">All Products</MenuItem>
                <MenuItem value="product1">Product A</MenuItem>
                <MenuItem value="product2">Product B</MenuItem>
              </TextField>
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

export default MyLeadsPage;

