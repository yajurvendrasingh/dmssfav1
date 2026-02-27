import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Grid,
  Chip,
  IconButton,
  Button,
} from '@mui/material';
import { Add, Search, Edit, Visibility } from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';
import StandardCard from '../../../components/common/StandardCard';
import PageHeader from '../../../components/common/PageHeader';
import StandardButton from '../../../components/common/StandardButton';
import { getSalesChannels } from '../../../services/dmsApi';

const MyCustomersPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [customers, setCustomers] = useState<any[]>([]);
  const [, setLoading] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const salesChannels = await getSalesChannels();
      // Use mock data if API returns empty
      setCustomers(salesChannels.length > 0 ? salesChannels : [
        {
          id: '1',
          name: 'ABC Retail Store',
          code: 'CUST-001',
          type: 'Retailer',
          mobile: '9876543210',
          email: 'abc@example.com',
          city: 'Mumbai',
          state: 'Maharashtra',
          status: 'active',
          createdAt: '2024-01-15',
        },
        {
          id: '2',
          name: 'XYZ Trading',
          code: 'CUST-002',
          type: 'Distributor',
          mobile: '9876543211',
          email: 'xyz@example.com',
          city: 'Delhi',
          state: 'Delhi',
          status: 'active',
          createdAt: '2024-01-14',
        },
        {
          id: '3',
          name: 'Premium Electronics',
          code: 'CUST-003',
          type: 'Retailer',
          mobile: '9876543212',
          email: 'premium@example.com',
          city: 'Bangalore',
          state: 'Karnataka',
          status: 'active',
          createdAt: '2024-01-13',
        },
        {
          id: '4',
          name: 'Global Distributors',
          code: 'CUST-004',
          type: 'Distributor',
          mobile: '9876543213',
          email: 'global@example.com',
          city: 'Chennai',
          state: 'Tamil Nadu',
          status: 'inactive',
          createdAt: '2024-01-12',
        },
        {
          id: '5',
          name: 'Metro Retail Chain',
          code: 'CUST-005',
          type: 'Retailer',
          mobile: '9876543214',
          email: 'metro@example.com',
          city: 'Pune',
          state: 'Maharashtra',
          status: 'active',
          createdAt: '2024-01-11',
        },
        {
          id: '6',
          name: 'City Mart',
          code: 'CUST-006',
          type: 'Retailer',
          mobile: '9876543215',
          email: 'citymart@example.com',
          city: 'Hyderabad',
          state: 'Telangana',
          status: 'active',
          createdAt: '2024-01-10',
        },
        {
          id: '7',
          name: 'Super Value Stores',
          code: 'CUST-007',
          type: 'Retailer',
          mobile: '9876543216',
          email: 'supervalue@example.com',
          city: 'Kolkata',
          state: 'West Bengal',
          status: 'active',
          createdAt: '2024-01-09',
        },
        {
          id: '8',
          name: 'Prime Wholesale',
          code: 'CUST-008',
          type: 'Wholesaler',
          mobile: '9876543217',
          email: 'prime@example.com',
          city: 'Ahmedabad',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2024-01-08',
        },
        {
          id: '9',
          name: 'Tech Solutions Pvt Ltd',
          code: 'CUST-009',
          type: 'Dealer',
          mobile: '9876543218',
          email: 'techsolutions@example.com',
          city: 'Noida',
          state: 'Uttar Pradesh',
          status: 'active',
          createdAt: '2024-01-07',
        },
        {
          id: '10',
          name: 'Mega Distributors',
          code: 'CUST-010',
          type: 'Distributor',
          mobile: '9876543219',
          email: 'mega@example.com',
          city: 'Surat',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2024-01-06',
        },
        {
          id: '11',
          name: 'Elite Retail Outlet',
          code: 'CUST-011',
          type: 'Retailer',
          mobile: '9876543220',
          email: 'elite@example.com',
          city: 'Jaipur',
          state: 'Rajasthan',
          status: 'active',
          createdAt: '2024-01-05',
        },
        {
          id: '12',
          name: 'National Wholesale Co',
          code: 'CUST-012',
          type: 'Wholesaler',
          mobile: '9876543221',
          email: 'national@example.com',
          city: 'Indore',
          state: 'Madhya Pradesh',
          status: 'inactive',
          createdAt: '2024-01-04',
        },
        {
          id: '13',
          name: 'Modern Trade Hub',
          code: 'CUST-013',
          type: 'Retailer',
          mobile: '9876543222',
          email: 'modernhub@example.com',
          city: 'Chandigarh',
          state: 'Punjab',
          status: 'active',
          createdAt: '2024-01-03',
        },
        {
          id: '14',
          name: 'Regional Distributors Ltd',
          code: 'CUST-014',
          type: 'Distributor',
          mobile: '9876543223',
          email: 'regional@example.com',
          city: 'Lucknow',
          state: 'Uttar Pradesh',
          status: 'active',
          createdAt: '2024-01-02',
        },
        {
          id: '15',
          name: 'Smart Retail Solutions',
          code: 'CUST-015',
          type: 'Retailer',
          mobile: '9876543224',
          email: 'smartretail@example.com',
          city: 'Bhopal',
          state: 'Madhya Pradesh',
          status: 'active',
          createdAt: '2024-01-01',
        },
        {
          id: '16',
          name: 'Bulk Trading Corporation',
          code: 'CUST-016',
          type: 'Wholesaler',
          mobile: '9876543225',
          email: 'bulktrading@example.com',
          city: 'Vadodara',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2023-12-30',
        },
        {
          id: '17',
          name: 'Express Dealer Network',
          code: 'CUST-017',
          type: 'Dealer',
          mobile: '9876543226',
          email: 'expressdealer@example.com',
          city: 'Coimbatore',
          state: 'Tamil Nadu',
          status: 'active',
          createdAt: '2023-12-29',
        },
        {
          id: '18',
          name: 'City Distributors',
          code: 'CUST-018',
          type: 'Distributor',
          mobile: '9876543227',
          email: 'citydist@example.com',
          city: 'Nagpur',
          state: 'Maharashtra',
          status: 'inactive',
          createdAt: '2023-12-28',
        },
        {
          id: '19',
          name: 'Premium Retail Group',
          code: 'CUST-019',
          type: 'Retailer',
          mobile: '9876543228',
          email: 'premiumgroup@example.com',
          city: 'Vishakhapatnam',
          state: 'Andhra Pradesh',
          status: 'active',
          createdAt: '2023-12-27',
        },
        {
          id: '20',
          name: 'Universal Wholesale',
          code: 'CUST-020',
          type: 'Wholesaler',
          mobile: '9876543229',
          email: 'universal@example.com',
          city: 'Ludhiana',
          state: 'Punjab',
          status: 'active',
          createdAt: '2023-12-26',
        },
      ]);
    } catch (error) {
      console.error('Error loading customers:', error);
      // Set mock data on error
      setCustomers([
        {
          id: '1',
          name: 'ABC Retail Store',
          code: 'CUST-001',
          type: 'Retailer',
          mobile: '9876543210',
          email: 'abc@example.com',
          city: 'Mumbai',
          state: 'Maharashtra',
          status: 'active',
          createdAt: '2024-01-15',
        },
        {
          id: '2',
          name: 'XYZ Trading',
          code: 'CUST-002',
          type: 'Distributor',
          mobile: '9876543211',
          email: 'xyz@example.com',
          city: 'Delhi',
          state: 'Delhi',
          status: 'active',
          createdAt: '2024-01-14',
        },
        {
          id: '3',
          name: 'Premium Electronics',
          code: 'CUST-003',
          type: 'Retailer',
          mobile: '9876543212',
          email: 'premium@example.com',
          city: 'Bangalore',
          state: 'Karnataka',
          status: 'active',
          createdAt: '2024-01-13',
        },
        {
          id: '4',
          name: 'Global Distributors',
          code: 'CUST-004',
          type: 'Distributor',
          mobile: '9876543213',
          email: 'global@example.com',
          city: 'Chennai',
          state: 'Tamil Nadu',
          status: 'inactive',
          createdAt: '2024-01-12',
        },
        {
          id: '5',
          name: 'Metro Retail Chain',
          code: 'CUST-005',
          type: 'Retailer',
          mobile: '9876543214',
          email: 'metro@example.com',
          city: 'Pune',
          state: 'Maharashtra',
          status: 'active',
          createdAt: '2024-01-11',
        },
        {
          id: '6',
          name: 'City Mart',
          code: 'CUST-006',
          type: 'Retailer',
          mobile: '9876543215',
          email: 'citymart@example.com',
          city: 'Hyderabad',
          state: 'Telangana',
          status: 'active',
          createdAt: '2024-01-10',
        },
        {
          id: '7',
          name: 'Super Value Stores',
          code: 'CUST-007',
          type: 'Retailer',
          mobile: '9876543216',
          email: 'supervalue@example.com',
          city: 'Kolkata',
          state: 'West Bengal',
          status: 'active',
          createdAt: '2024-01-09',
        },
        {
          id: '8',
          name: 'Prime Wholesale',
          code: 'CUST-008',
          type: 'Wholesaler',
          mobile: '9876543217',
          email: 'prime@example.com',
          city: 'Ahmedabad',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2024-01-08',
        },
        {
          id: '9',
          name: 'Tech Solutions Pvt Ltd',
          code: 'CUST-009',
          type: 'Dealer',
          mobile: '9876543218',
          email: 'techsolutions@example.com',
          city: 'Noida',
          state: 'Uttar Pradesh',
          status: 'active',
          createdAt: '2024-01-07',
        },
        {
          id: '10',
          name: 'Mega Distributors',
          code: 'CUST-010',
          type: 'Distributor',
          mobile: '9876543219',
          email: 'mega@example.com',
          city: 'Surat',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2024-01-06',
        },
        {
          id: '11',
          name: 'Elite Retail Outlet',
          code: 'CUST-011',
          type: 'Retailer',
          mobile: '9876543220',
          email: 'elite@example.com',
          city: 'Jaipur',
          state: 'Rajasthan',
          status: 'active',
          createdAt: '2024-01-05',
        },
        {
          id: '12',
          name: 'National Wholesale Co',
          code: 'CUST-012',
          type: 'Wholesaler',
          mobile: '9876543221',
          email: 'national@example.com',
          city: 'Indore',
          state: 'Madhya Pradesh',
          status: 'inactive',
          createdAt: '2024-01-04',
        },
        {
          id: '13',
          name: 'Modern Trade Hub',
          code: 'CUST-013',
          type: 'Retailer',
          mobile: '9876543222',
          email: 'modernhub@example.com',
          city: 'Chandigarh',
          state: 'Punjab',
          status: 'active',
          createdAt: '2024-01-03',
        },
        {
          id: '14',
          name: 'Regional Distributors Ltd',
          code: 'CUST-014',
          type: 'Distributor',
          mobile: '9876543223',
          email: 'regional@example.com',
          city: 'Lucknow',
          state: 'Uttar Pradesh',
          status: 'active',
          createdAt: '2024-01-02',
        },
        {
          id: '15',
          name: 'Smart Retail Solutions',
          code: 'CUST-015',
          type: 'Retailer',
          mobile: '9876543224',
          email: 'smartretail@example.com',
          city: 'Bhopal',
          state: 'Madhya Pradesh',
          status: 'active',
          createdAt: '2024-01-01',
        },
        {
          id: '16',
          name: 'Bulk Trading Corporation',
          code: 'CUST-016',
          type: 'Wholesaler',
          mobile: '9876543225',
          email: 'bulktrading@example.com',
          city: 'Vadodara',
          state: 'Gujarat',
          status: 'active',
          createdAt: '2023-12-30',
        },
        {
          id: '17',
          name: 'Express Dealer Network',
          code: 'CUST-017',
          type: 'Dealer',
          mobile: '9876543226',
          email: 'expressdealer@example.com',
          city: 'Coimbatore',
          state: 'Tamil Nadu',
          status: 'active',
          createdAt: '2023-12-29',
        },
        {
          id: '18',
          name: 'City Distributors',
          code: 'CUST-018',
          type: 'Distributor',
          mobile: '9876543227',
          email: 'citydist@example.com',
          city: 'Nagpur',
          state: 'Maharashtra',
          status: 'inactive',
          createdAt: '2023-12-28',
        },
        {
          id: '19',
          name: 'Premium Retail Group',
          code: 'CUST-019',
          type: 'Retailer',
          mobile: '9876543228',
          email: 'premiumgroup@example.com',
          city: 'Vishakhapatnam',
          state: 'Andhra Pradesh',
          status: 'active',
          createdAt: '2023-12-27',
        },
        {
          id: '20',
          name: 'Universal Wholesale',
          code: 'CUST-020',
          type: 'Wholesaler',
          mobile: '9876543229',
          email: 'universal@example.com',
          city: 'Ludhiana',
          state: 'Punjab',
          status: 'active',
          createdAt: '2023-12-26',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = 
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.mobile?.includes(searchTerm) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    { id: 'code', label: 'Customer Code', minWidth: 120 },
    { id: 'name', label: 'Customer Name', minWidth: 180 },
    { id: 'type', label: 'Type', minWidth: 120 },
    { id: 'mobile', label: 'Mobile', minWidth: 120 },
    { id: 'email', label: 'Email', minWidth: 180 },
    { id: 'city', label: 'City', minWidth: 120 },
    { 
      id: 'status', 
      label: 'Status', 
      minWidth: 100,
      format: (_value: unknown, row: any) => (
        <Chip
          label={row.status === 'active' ? 'Active' : 'Inactive'}
          color={row.status === 'active' ? 'success' : 'default'}
          size="small"
        />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      minWidth: 120,
      format: (_value: unknown, row: any) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton size="small" onClick={() => handleView(row.id)} color="primary">
            <Visibility fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => handleEdit(row.id)} color="primary">
            <Edit fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  const handleView = (id: string) => {
    console.log('View customer:', id);
    // TODO: Navigate to customer detail page
  };

  const handleEdit = (id: string) => {
    console.log('Edit customer:', id);
    // TODO: Navigate to edit customer page
  };

  const tableData = filteredCustomers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      <PageHeader 
        title="My Customers"
        subtitle="Manage your customers (linked to DMS Sales Channels)"
        action={
          <StandardButton 
            buttonVariant="primary"
            startIcon={<Add />}
            onClick={() => navigate('/sfa/customers/create')}
          >
            Create Customer
          </StandardButton>
        }
      />

      <StandardCard cardVariant="bordered">
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search by name, code, mobile, or email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: '#8392ab' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                size="small"
                select
                label="Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          <DataTable
            columns={columns}
            rows={tableData}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Showing {tableData.length} of {filteredCustomers.length} customers
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                sx={{ textTransform: 'none' }}
              >
                Previous
              </Button>
              <Button
                size="small"
                onClick={() => setPage(Math.min(Math.ceil(filteredCustomers.length / rowsPerPage) - 1, page + 1))}
                disabled={page >= Math.ceil(filteredCustomers.length / rowsPerPage) - 1}
                sx={{ textTransform: 'none' }}
              >
                Next
              </Button>
            </Box>
          </Box>
      </StandardCard>
    </Box>
  );
};

export default MyCustomersPage;
