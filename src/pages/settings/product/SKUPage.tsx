import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  TextField,
  MenuItem,
  Button,
  Grid,
  IconButton,
  Switch,
  FormControlLabel,
  Alert,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from '@mui/material';
import {
  ExpandMore,
  Add,
  Visibility,
  Edit,
  FirstPage,
  LastPage,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';

interface SKURow {
  id: string;
  sNo: number;
  brand: string;
  category: string;
  subcategory: string;
  model: string;
  color: string;
  skuCode: string;
  skuName: string;
  status: boolean;
}

const SKUPage = () => {
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    category: '',
    subcategory: '',
    model: '',
    color: '',
    skuCode: '',
    skuName: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [searchFilters, setSearchFilters] = useState({
    brand: '',
    category: '',
    subcategory: '',
    model: '',
    color: '',
    skuCode: '',
    status: 'All',
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [jumpToPage, setJumpToPage] = useState('');

  // Mock data - in real app, fetch from masters
  const availableBrands = ['Brand A', 'Brand B', 'Brand C'];
  const availableCategories: { [key: string]: string[] } = {
    'Brand A': ['Category 1', 'Category 2'],
    'Brand B': ['Category 1', 'Category 3'],
    'Brand C': ['Category 2'],
  };
  const availableSubCategories: { [key: string]: string[] } = {
    'Category 1': ['Subcategory A', 'Subcategory B'],
    'Category 2': ['Subcategory C'],
    'Category 3': ['Subcategory D'],
  };
  const availableModels: { [key: string]: string[] } = {
    'Brand A-Category 1-Subcategory A': ['Model 1', 'Model 2'],
    'Brand A-Category 1-Subcategory B': ['Model 3'],
    'Brand B-Category 1-Subcategory A': ['Model 4'],
  };
  const availableColors = ['Red', 'Blue', 'Green', 'Black', 'White'];

  const mockSKUs: SKURow[] = [
    { id: '1', sNo: 1, brand: 'Brand A', category: 'Category 1', subcategory: 'Subcategory A', model: 'Model 1', color: 'Red', skuCode: 'SKU001', skuName: 'SKU Name 1', status: true },
    { id: '2', sNo: 2, brand: 'Brand A', category: 'Category 1', subcategory: 'Subcategory A', model: 'Model 1', color: 'Blue', skuCode: 'SKU002', skuName: 'SKU Name 2', status: true },
  ];
  const [skus, setSkus] = useState<SKURow[]>(mockSKUs);

  // Filter dependent dropdowns
  const filteredCategories = formData.brand ? (availableCategories[formData.brand] || []) : [];
  const filteredSubCategories = formData.category ? (availableSubCategories[formData.category] || []) : [];
  const modelKey = formData.brand && formData.category && formData.subcategory
    ? `${formData.brand}-${formData.category}-${formData.subcategory}`
    : '';
  const filteredModels = modelKey ? (availableModels[modelKey] || []) : [];

  // Reset dependent fields when parent changes
  useEffect(() => {
    if (!formData.brand) {
      setFormData((prev) => ({ ...prev, category: '', subcategory: '', model: '' }));
    }
  }, [formData.brand]);

  useEffect(() => {
    if (!formData.category) {
      setFormData((prev) => ({ ...prev, subcategory: '', model: '' }));
    }
  }, [formData.category]);

  useEffect(() => {
    if (!formData.subcategory) {
      setFormData((prev) => ({ ...prev, model: '' }));
    }
  }, [formData.subcategory]);

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.brand || !formData.category || !formData.subcategory || !formData.model || !formData.color || !formData.skuCode.trim() || !formData.skuName.trim()) {
      setError('All required fields must be filled.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const newSKU: SKURow = {
        id: String(skus.length + 1),
        sNo: skus.length + 1,
        brand: formData.brand,
        category: formData.category,
        subcategory: formData.subcategory,
        model: formData.model,
        color: formData.color,
        skuCode: formData.skuCode.trim(),
        skuName: formData.skuName.trim(),
        status: true,
      };
      setSkus((prev) => [...prev, newSKU]);
      setFormData({ brand: '', category: '', subcategory: '', model: '', color: '', skuCode: '', skuName: '' });
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({ brand: '', category: '', subcategory: '', model: '', color: '', skuCode: '', skuName: '' });
    setError('');
    setSuccess(false);
  };

  const handleFilterChange = (field: string, value: string) => {
    setSearchFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setSearchFilters({ brand: '', category: '', subcategory: '', model: '', color: '', skuCode: '', status: 'All' });
    setShowSearchResults(false);
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    setSkus((prev) =>
      prev.map((sku) => (sku.id === id ? { ...sku, status: !currentStatus } : sku))
    );
  };

  const handleEdit = (row: SKURow) => {
    setFormData({
      brand: row.brand,
      category: row.category,
      subcategory: row.subcategory,
      model: row.model,
      color: row.color,
      skuCode: row.skuCode,
      skuName: row.skuName,
    });
    setSkus((prev) => prev.filter((s) => s.id !== row.id));
    setAccordionExpanded('create');
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleJumpToPage = () => {
    const pageNum = parseInt(jumpToPage, 10);
    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(skus.length / rowsPerPage)) {
      setPage(pageNum - 1);
      setJumpToPage('');
    }
  };

  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(Math.max(0, Math.ceil(skus.length / rowsPerPage) - 1));
  const handlePreviousPage = () => setPage((prev) => Math.max(0, prev - 1));
  const handleNextPage = () => setPage((prev) => Math.min(Math.ceil(skus.length / rowsPerPage) - 1, prev + 1));

  const filteredSKUs = skus.filter((sku) => {
    return (
      (searchFilters.brand === '' || sku.brand === searchFilters.brand) &&
      (searchFilters.category === '' || sku.category === searchFilters.category) &&
      (searchFilters.subcategory === '' || sku.subcategory === searchFilters.subcategory) &&
      (searchFilters.model === '' || sku.model === searchFilters.model) &&
      (searchFilters.color === '' || sku.color === searchFilters.color) &&
      (searchFilters.skuCode === '' || sku.skuCode.toLowerCase().includes(searchFilters.skuCode.toLowerCase()) || sku.skuName.toLowerCase().includes(searchFilters.skuCode.toLowerCase())) &&
      (searchFilters.status === 'All' || sku.status === (searchFilters.status === 'Active'))
    );
  });

  const displayedRows = filteredSKUs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          SKU created successfully!
        </Alert>
      )}

      {/* Create Accordion - Single Line */}
      <Accordion
        expanded={accordionExpanded === 'create'}
        onChange={handleAccordionChange('create')}
        sx={{
          mb: accordionExpanded === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: accordionExpanded === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create SKU
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create SKU Card - Appears below accordion when expanded */}
      {accordionExpanded === 'create' && (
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
            <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Brand *"
                  select
                  required
                  value={formData.brand}
                  onChange={(e) => handleInputChange('brand', e.target.value)}
                >
                  <MenuItem value="">Select Brand</MenuItem>
                  {availableBrands.map((brand) => (
                    <MenuItem key={brand} value={brand}>
                      {brand}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Category *"
                  select
                  required
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  disabled={!formData.brand}
                >
                  <MenuItem value="">Select Category</MenuItem>
                  {filteredCategories.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Subcategory *"
                  select
                  required
                  value={formData.subcategory}
                  onChange={(e) => handleInputChange('subcategory', e.target.value)}
                  disabled={!formData.category}
                >
                  <MenuItem value="">Select Subcategory</MenuItem>
                  {filteredSubCategories.map((subcat) => (
                    <MenuItem key={subcat} value={subcat}>
                      {subcat}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Model *"
                  select
                  required
                  value={formData.model}
                  onChange={(e) => handleInputChange('model', e.target.value)}
                  disabled={!modelKey}
                >
                  <MenuItem value="">Select Model</MenuItem>
                  {filteredModels.map((model) => (
                    <MenuItem key={model} value={model}>
                      {model}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Color *"
                  select
                  required
                  value={formData.color}
                  onChange={(e) => handleInputChange('color', e.target.value)}
                >
                  <MenuItem value="">Select Color</MenuItem>
                  {availableColors.map((color) => (
                    <MenuItem key={color} value={color}>
                      {color}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="SKU Code *"
                  required
                  value={formData.skuCode}
                  onChange={(e) => handleInputChange('skuCode', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="SKU Name *"
                  required
                  value={formData.skuName}
                  onChange={(e) => handleInputChange('skuName', e.target.value)}
                />
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="outlined" onClick={handleCancel} size="medium" sx={{ px: 3, py: 1, fontWeight: 600 }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={loading} size="medium" sx={{ px: 3, py: 1, fontWeight: 600 }}>
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* View SKU Accordion - Single Line */}
      <Accordion
        expanded={accordionExpanded === 'view'}
        onChange={handleAccordionChange('view')}
        sx={{
          mb: accordionExpanded === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: accordionExpanded === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: accordionExpanded === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
          '&:before': {
            display: 'none',
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          sx={{
            minHeight: 48,
            py: 1,
            px: 2,
            '&.Mui-expanded': {
              minHeight: 48,
              bgcolor: accordionExpanded === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: accordionExpanded === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: accordionExpanded === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View SKU
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Search Card - Appears below accordion when expanded */}
      {accordionExpanded === 'view' && (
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
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Brand"
                      select
                      value={searchFilters.brand}
                      onChange={(e) => handleFilterChange('brand', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {availableBrands.map((brand) => (
                        <MenuItem key={brand} value={brand}>
                          {brand}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Category"
                      select
                      value={searchFilters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {Object.values(availableCategories).flat().filter((v, i, a) => a.indexOf(v) === i).map((cat) => (
                        <MenuItem key={cat} value={cat}>
                          {cat}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Subcategory"
                      select
                      value={searchFilters.subcategory}
                      onChange={(e) => handleFilterChange('subcategory', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {Object.values(availableSubCategories).flat().filter((v, i, a) => a.indexOf(v) === i).map((subcat) => (
                        <MenuItem key={subcat} value={subcat}>
                          {subcat}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Model"
                      select
                      value={searchFilters.model}
                      onChange={(e) => handleFilterChange('model', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {Object.values(availableModels).flat().filter((v, i, a) => a.indexOf(v) === i).map((model) => (
                        <MenuItem key={model} value={model}>
                          {model}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Color"
                      select
                      value={searchFilters.color}
                      onChange={(e) => handleFilterChange('color', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {availableColors.map((color) => (
                        <MenuItem key={color} value={color}>
                          {color}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="SKU Code / SKU Name"
                      value={searchFilters.skuCode}
                      onChange={(e) => handleFilterChange('skuCode', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Status"
                      select
                      value={searchFilters.status}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                    >
                      <MenuItem value="All">All</MenuItem>
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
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
      )}

      {/* SKU List Card - Appears below search when search is clicked */}
      {accordionExpanded === 'view' && showSearchResults && (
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
                <TableContainer component={Paper} elevation={0} sx={{ border: 'none', borderRadius: 2 }}>
                  <Table stickyHeader aria-label="sku table">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          S.No
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Brand
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Category
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Subcategory
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Model
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Color
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          SKU Code
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          SKU Name
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Status
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Edit
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {displayedRows.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={11} align="center" sx={{ py: 6 }}>
                            <Typography variant="body2" color="text.secondary">
                              No data available
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ) : (
                        displayedRows.map((row, index) => (
                          <TableRow
                            hover
                            key={row.id}
                            sx={{
                              '&:hover': { bgcolor: '#f8f9fa' },
                              transition: 'background-color 0.15s ease',
                              '&:last-child td': { borderBottom: 'none' },
                            }}
                          >
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {page * rowsPerPage + index + 1}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.brand}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.category}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.subcategory}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.model}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.color}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.skuCode}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.skuName}
                            </TableCell>
                            <TableCell align="center" sx={{ py: 1.5, fontSize: '0.875rem', borderBottom: '1px solid #dee2e6' }}>
                              <FormControlLabel
                                control={
                                  <Switch
                                    checked={row.status}
                                    onChange={() => handleStatusToggle(row.id, row.status)}
                                    name={`status-${row.id}`}
                                    color="primary"
                                  />
                                }
                                label={row.status ? 'Active' : 'Inactive'}
                                labelPlacement="top"
                                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.75rem', color: '#344767' } }}
                              />
                            </TableCell>
                            <TableCell align="center" sx={{ py: 1.5, fontSize: '0.875rem', borderBottom: '1px solid #dee2e6' }}>
                              <IconButton
                                size="small"
                                onClick={() => handleEdit(row)}
                                sx={{
                                  color: '#11cdef',
                                  '&:hover': {
                                    bgcolor: 'rgba(17, 205, 239, 0.08)',
                                  },
                                }}
                              >
                                <Edit fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Pagination */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Total Records: {filteredSKUs.length}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Page Size:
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
                    <IconButton onClick={handleFirstPage} disabled={page === 0}>
                      <FirstPage />
                    </IconButton>
                    <IconButton onClick={handlePreviousPage} disabled={page === 0}>
                      <KeyboardArrowLeft />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary">
                      Page {page + 1} of {Math.ceil(filteredSKUs.length / rowsPerPage) || 1}
                    </Typography>
                    <IconButton onClick={handleNextPage} disabled={page >= Math.ceil(filteredSKUs.length / rowsPerPage) - 1}>
                      <KeyboardArrowRight />
                    </IconButton>
                    <IconButton onClick={handleLastPage} disabled={page >= Math.ceil(filteredSKUs.length / rowsPerPage) - 1}>
                      <LastPage />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      Jump to Page:
                    </Typography>
                    <TextField
                      type="number"
                      value={jumpToPage}
                      onChange={(e) => setJumpToPage(e.target.value)}
                      onBlur={handleJumpToPage}
                      size="small"
                      sx={{ width: 60 }}
                      inputProps={{ min: 1, max: Math.ceil(filteredSKUs.length / rowsPerPage) || 1 }}
                    />
                  </Box>
                </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SKUPage;
