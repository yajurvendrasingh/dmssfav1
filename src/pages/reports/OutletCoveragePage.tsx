import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
} from '@mui/material';
import { Download, Print, LocationOn } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';

const OutletCoveragePage = () => {
  const [filters, setFilters] = useState({
    country: '',
    state: '',
    city: '',
    area: '',
  });

  const coverageData = [
    {
      id: '1',
      area: 'Area 1',
      city: 'Mumbai',
      state: 'Maharashtra',
      totalOutlets: 50,
      activeOutlets: 45,
      coverage: '90%',
    },
    {
      id: '2',
      area: 'Area 2',
      city: 'Pune',
      state: 'Maharashtra',
      totalOutlets: 30,
      activeOutlets: 28,
      coverage: '93%',
    },
  ];

  const columns = [
    { id: 'area', label: 'Area', minWidth: 120 },
    { id: 'city', label: 'City', minWidth: 120 },
    { id: 'state', label: 'State', minWidth: 120 },
    { id: 'totalOutlets', label: 'Total Outlets', minWidth: 120 },
    { id: 'activeOutlets', label: 'Active Outlets', minWidth: 120 },
    { id: 'coverage', label: 'Coverage', minWidth: 100 },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 700, letterSpacing: '-0.01em' }}>
        Outlet Coverage Report
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Track retailer coverage across different geographical areas
      </Typography>

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Country"
              select
              value={filters.country}
              onChange={(e) => setFilters({ ...filters, country: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="india">India</MenuItem>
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
              <MenuItem value="maharashtra">Maharashtra</MenuItem>
              <MenuItem value="gujarat">Gujarat</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="City"
              select
              value={filters.city}
              onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="mumbai">Mumbai</MenuItem>
              <MenuItem value="pune">Pune</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Area"
              select
              value={filters.area}
              onChange={(e) => setFilters({ ...filters, area: e.target.value })}
              size="small"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="area1">Area 1</MenuItem>
              <MenuItem value="area2">Area 2</MenuItem>
            </TextField>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
          <Button variant="contained" startIcon={<Download />}>
            Export Excel
          </Button>
          <Button variant="contained" startIcon={<Print />}>
            Export PDF
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <LocationOn sx={{ fontSize: 40, color: 'primary.main' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    80
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Outlets
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <LocationOn sx={{ fontSize: 40, color: 'success.main' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    73
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Outlets
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <LocationOn sx={{ fontSize: 40, color: 'info.main' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    91%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Coverage Rate
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <DataTable columns={columns} rows={coverageData} />
    </Box>
  );
};

export default OutletCoveragePage;

