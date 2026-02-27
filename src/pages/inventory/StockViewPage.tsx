import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Paper,
  Grid,
} from '@mui/material';
import { Stock } from '../../types';
import DataTable from '../../components/common/DataTable';

const StockViewPage = () => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [filters, setFilters] = useState({
    brand: '',
    category: '',
    location: '',
  });

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockStocks: Stock[] = [
      {
        id: '1',
        sku: 'SKU-001',
        brand: 'Brand 1',
        category: 'Category 1',
        location: 'Warehouse 1',
        quantity: 100,
        mrp: 1000,
        organizationId: 'org-1',
      },
    ];
    setStocks(mockStocks);
  }, []);

  const columns = [
    { id: 'sku', label: 'SKU', minWidth: 100 },
    { id: 'brand', label: 'Brand', minWidth: 100 },
    { id: 'category', label: 'Category', minWidth: 100 },
    { id: 'location', label: 'Location', minWidth: 120 },
    { id: 'quantity', label: 'Quantity', minWidth: 100 },
    { id: 'mrp', label: 'MRP', minWidth: 100, format: (value: number) => `₹${value}` },
  ];

  const filteredStocks = stocks.filter((stock) => {
    if (filters.brand && stock.brand !== filters.brand) return false;
    if (filters.category && stock.category !== filters.category) return false;
    if (filters.location && stock.location !== filters.location) return false;
    return true;
  });

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Brand"
              value={filters.brand}
              onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Category"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              size="small"
            />
          </Grid>
        </Grid>
      </Paper>

      <DataTable columns={columns} rows={filteredStocks} />
    </Box>
  );
};

export default StockViewPage;

