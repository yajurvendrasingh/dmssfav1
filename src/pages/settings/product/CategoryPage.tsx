import { useState } from 'react';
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
  Checkbox,
  FormGroup,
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

interface CategoryRow {
  id: string;
  sNo: number;
  categoryName: string;
  mappedBrands: string;
  status: boolean;
}

const CategoryPage = () => {
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [formData, setFormData] = useState({ categoryName: '', selectedBrands: [] as string[] });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [searchFilters, setSearchFilters] = useState({
    brand: '',
    categoryName: '',
    status: 'All',
  });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [jumpToPage, setJumpToPage] = useState('');

  // Mock brands - in real app, fetch from Brand master
  const availableBrands = ['Brand A', 'Brand B', 'Brand C', 'Brand D'];

  const mockCategories: CategoryRow[] = [
    { id: '1', sNo: 1, categoryName: 'Category 1', mappedBrands: 'Brand A, Brand B', status: true },
    { id: '2', sNo: 2, categoryName: 'Category 2', mappedBrands: 'Brand C', status: true },
    { id: '3', sNo: 3, categoryName: 'Category 3', mappedBrands: 'Brand A, Brand D', status: false },
  ];
  const [categories, setCategories] = useState<CategoryRow[]>(mockCategories);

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

  const handleBrandToggle = (brand: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedBrands: prev.selectedBrands.includes(brand)
        ? prev.selectedBrands.filter((b) => b !== brand)
        : [...prev.selectedBrands, brand],
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.categoryName.trim()) {
      setError('Category Name is required.');
      return;
    }
    if (formData.selectedBrands.length === 0) {
      setError('At least one Brand must be selected.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const newCategory: CategoryRow = {
        id: String(categories.length + 1),
        sNo: categories.length + 1,
        categoryName: formData.categoryName.trim(),
        mappedBrands: formData.selectedBrands.join(', '),
        status: true,
      };
      setCategories((prev) => [...prev, newCategory]);
      setFormData({ categoryName: '', selectedBrands: [] });
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({ categoryName: '', selectedBrands: [] });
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
    setSearchFilters({ brand: '', categoryName: '', status: 'All' });
    setShowSearchResults(false);
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, status: !currentStatus } : cat))
    );
  };

  const handleEdit = (row: CategoryRow) => {
    const brands = row.mappedBrands.split(', ').filter(Boolean);
    setFormData({ categoryName: row.categoryName, selectedBrands: brands });
    setCategories((prev) => prev.filter((c) => c.id !== row.id));
    setAccordionExpanded('create');
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleJumpToPage = () => {
    const pageNum = parseInt(jumpToPage, 10);
    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(categories.length / rowsPerPage)) {
      setPage(pageNum - 1);
      setJumpToPage('');
    }
  };

  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(Math.max(0, Math.ceil(categories.length / rowsPerPage) - 1));
  const handlePreviousPage = () => setPage((prev) => Math.max(0, prev - 1));
  const handleNextPage = () => setPage((prev) => Math.min(Math.ceil(categories.length / rowsPerPage) - 1, prev + 1));

  const filteredCategories = categories.filter((cat) => {
    return (
      (searchFilters.brand === '' || cat.mappedBrands.includes(searchFilters.brand)) &&
      (searchFilters.categoryName === '' || cat.categoryName.toLowerCase().includes(searchFilters.categoryName.toLowerCase())) &&
      (searchFilters.status === 'All' || cat.status === (searchFilters.status === 'Active'))
    );
  });

  const displayedRows = filteredCategories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Category created successfully!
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
              Create Category
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create Category Card - Appears below accordion when expanded */}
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
            <Grid container spacing={1.5} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Category Name *"
                  required
                  value={formData.categoryName}
                  onChange={(e) => handleInputChange('categoryName', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ mb: 0.75, fontWeight: 600, color: '#344767', fontSize: '0.875rem' }}>
                  Brand Mapping *
                </Typography>
                <FormGroup>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {availableBrands.map((brand) => (
                      <FormControlLabel
                        key={brand}
                        control={
                          <Checkbox
                            checked={formData.selectedBrands.includes(brand)}
                            onChange={() => handleBrandToggle(brand)}
                            size="small"
                          />
                        }
                        label={brand}
                        sx={{ m: 0 }}
                      />
                    ))}
                  </Box>
                </FormGroup>
              </Grid>
            </Grid>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="outlined" onClick={handleCancel} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={loading} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                {loading ? 'Saving...' : 'Save'}
              </Button>
            </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* View Category Accordion - Single Line */}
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
              View Category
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
            <Box>
            {/* Search Section - No nested card, no duplicate header */}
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
                      label="Category Name"
                      value={searchFilters.categoryName}
                      onChange={(e) => handleFilterChange('categoryName', e.target.value)}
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
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Category List Card - Appears below search when search is clicked */}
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
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: '#e9ecef', borderRadius: 1 }}>
                  <Table stickyHeader aria-label="category table">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          S.No
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Category Name
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                          Mapped Brands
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
                          <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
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
                              {row.categoryName}
                            </TableCell>
                            <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                              {row.mappedBrands}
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5, px: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Total Records: {filteredCategories.length}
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
                      Page {page + 1} of {Math.ceil(filteredCategories.length / rowsPerPage) || 1}
                    </Typography>
                    <IconButton onClick={handleNextPage} disabled={page >= Math.ceil(filteredCategories.length / rowsPerPage) - 1}>
                      <KeyboardArrowRight />
                    </IconButton>
                    <IconButton onClick={handleLastPage} disabled={page >= Math.ceil(filteredCategories.length / rowsPerPage) - 1}>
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
                      inputProps={{ min: 1, max: Math.ceil(filteredCategories.length / rowsPerPage) || 1 }}
                    />
                  </Box>
                </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default CategoryPage;
