import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Alert,
} from '@mui/material';
import { Delete, Add } from '@mui/icons-material';
import { OrderItem } from '../../types';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    orderFrom: '',
    orderTo: '',
    skuSelectionType: 'manual',
    brand: '',
    category: '',
    subCategory: '',
    model: '',
    sku: '',
    quantity: '',
  });
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddItem = () => {
    if (!formData.sku || !formData.quantity) {
      setError('Please select SKU and enter quantity');
      return;
    }

    const newItem: OrderItem = {
      id: Date.now().toString(),
      brand: formData.brand,
      category: formData.category,
      subCategory: formData.subCategory,
      model: formData.model,
      sku: formData.sku,
      quantity: parseInt(formData.quantity),
    };

    setOrderItems([...orderItems, newItem]);
    setFormData({
      ...formData,
      brand: '',
      category: '',
      subCategory: '',
      model: '',
      sku: '',
      quantity: '',
    });
    setError('');
  };

  const handleRemoveItem = (id: string) => {
    setOrderItems(orderItems.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (orderItems.length === 0) {
      setError('Please add at least one item to the order');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      navigate('/orders/status');
    }, 1000);
  };

  // Mock data - replace with actual API calls
  const orderFromOptions = [
    { value: 'ret1', label: 'Retailer 1' },
    { value: 'ret2', label: 'Retailer 2' },
    { value: 'ret3', label: 'Retailer 3' },
  ];

  const orderToOptions = [
    { value: 'dist1', label: 'Distributor 1' },
    { value: 'dist2', label: 'Distributor 2' },
    { value: 'dist3', label: 'Distributor 3' },
  ];

  const brands = [
    { value: 'brand1', label: 'Brand 1' },
    { value: 'brand2', label: 'Brand 2' },
  ];

  const categories = [
    { value: 'cat1', label: 'Category 1' },
    { value: 'cat2', label: 'Category 2' },
  ];

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="orderFrom"
                name="orderFrom"
                label="Order From"
                select
                required
                value={formData.orderFrom}
                onChange={handleChange}
              >
                {orderFromOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="orderTo"
                name="orderTo"
                label="Order To"
                select
                required
                value={formData.orderTo}
                onChange={handleChange}
              >
                {orderToOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="skuSelectionType"
                name="skuSelectionType"
                label="SKU Selection Type"
                select
                value={formData.skuSelectionType}
                onChange={handleChange}
              >
                <MenuItem value="manual">Manual</MenuItem>
                <MenuItem value="list">SKU List</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'medium' }}>
            Add Items
          </Typography>

          {formData.skuSelectionType === 'manual' ? (
            <>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="brand"
                    name="brand"
                    label="Brand"
                    select
                    value={formData.brand}
                    onChange={handleChange}
                    size="small"
                  >
                    {brands.map((brand) => (
                      <MenuItem key={brand.value} value={brand.value}>
                        {brand.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="category"
                    name="category"
                    label="Category"
                    select
                    value={formData.category}
                    onChange={handleChange}
                    size="small"
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="subCategory"
                    name="subCategory"
                    label="Sub-Category"
                    value={formData.subCategory}
                    onChange={handleChange}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="model"
                    name="model"
                    label="Model"
                    value={formData.model}
                    onChange={handleChange}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="sku"
                    name="sku"
                    label="SKU"
                    required
                    value={formData.sku}
                    onChange={handleChange}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <TextField
                    fullWidth
                    id="quantity"
                    name="quantity"
                    label="Quantity"
                    type="number"
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    size="small"
                  />
                </Grid>
              </Grid>

              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={handleAddItem}
                sx={{ mb: 3, textTransform: 'none' }}
              >
                Add to List
              </Button>
            </>
          ) : (
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Select SKUs from your saved list or create a new list
              </Typography>
              <TextField
                fullWidth
                select
                label="Select SKU List"
                value=""
                onChange={() => {}}
                sx={{ mb: 2 }}
              >
                <MenuItem value="list1">My SKU List 1</MenuItem>
                <MenuItem value="list2">My SKU List 2</MenuItem>
              </TextField>
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={() => {
                  // TODO: Implement SKU list selection and add to order
                  alert('SKU List mode - Select SKUs from list to add');
                }}
                sx={{ textTransform: 'none' }}
              >
                Load SKU List
              </Button>
            </Box>
          )}

          {orderItems.length > 0 && (
            <TableContainer component={Paper} sx={{ mb: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Brand</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Model</TableCell>
                    <TableCell>SKU</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orderItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.brand}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.model}</TableCell>
                      <TableCell>{item.sku}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          onClick={() => handleRemoveItem(item.id)}
                          color="error"
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/orders/status')}
              sx={{ textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading || orderItems.length === 0}
              sx={{
                backgroundColor: '#007bff',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#0056b3' },
              }}
            >
              {loading ? 'Submitting...' : 'Submit Order'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default PlaceOrderPage;

