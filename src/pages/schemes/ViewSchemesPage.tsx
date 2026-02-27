import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  Grid,
} from '@mui/material';
import DataTable from '../../components/common/DataTable';
import { Scheme } from '../../types';

const ViewSchemesPage = () => {
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    schemeName: '',
    status: 'All',
    fromDate: '',
    toDate: '',
  });
  const [schemes, setSchemes] = useState<Scheme[]>([]);

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockSchemes: Scheme[] = [
      {
        id: '1',
        name: 'Summer Sale',
        description: 'Summer discount scheme',
        startDate: '2024-01-01',
        endDate: '2024-03-31',
        applicableTo: 'all',
        status: 'active',
        organizationId: 'org-1',
      },
    ];
    setSchemes(mockSchemes);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    setShowSearchResults(true);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      schemeName: '',
      status: 'All',
      fromDate: '',
      toDate: '',
    });
    setShowSearchResults(false);
  };

  const filteredSchemes = schemes.filter((scheme) => {
    return (
      (searchFilters.schemeName === '' || scheme.name.toLowerCase().includes(searchFilters.schemeName.toLowerCase())) &&
      (searchFilters.status === 'All' || scheme.status === searchFilters.status) &&
      (searchFilters.fromDate === '' || scheme.startDate >= searchFilters.fromDate) &&
      (searchFilters.toDate === '' || scheme.endDate <= searchFilters.toDate)
    );
  });

  const columns = [
    { id: 'name', label: 'Scheme Name', minWidth: 150 },
    { id: 'description', label: 'Description', minWidth: 200 },
    { id: 'startDate', label: 'Start Date', minWidth: 120 },
    { id: 'endDate', label: 'End Date', minWidth: 120 },
    { id: 'applicableTo', label: 'Applicable To', minWidth: 120 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      format: (value: string) => (
        <span style={{ color: value === 'active' ? 'green' : value === 'expired' ? 'red' : 'gray' }}>
          {value.toUpperCase()}
        </span>
      ),
    },
  ];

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
                label="Scheme Name"
                name="schemeName"
                value={searchFilters.schemeName}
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
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="expired">Expired</MenuItem>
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

      {/* Scheme List Card - Appears below search when search is clicked */}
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
            <DataTable columns={columns} rows={filteredSchemes} />
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ViewSchemesPage;

