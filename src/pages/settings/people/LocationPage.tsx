import { useState, useRef } from 'react';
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
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  IconButton,
  Switch,
  FormControlLabel as SwitchFormControlLabel,
  Alert,
  Link,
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
  CloudUpload,
  Download,
} from '@mui/icons-material';

const LocationPage = () => {
  const [accordionExpanded, setAccordionExpanded] = useState<string | false>(false);
  const [formData, setFormData] = useState({
    selectMode: 'Interface',
    hierarchy: '',
    reportingHierarchy: '',
    country: '',
    region: '',
    state: '',
    city: '',
    locationName: '',
    locationCode: '',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // View state
  const [searchFilters, setSearchFilters] = useState({
    type: '',
    hierarchy: '',
    locationCode: '',
    locationName: '',
  });
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setAccordionExpanded(isExpanded ? panel : false);
    if (!isExpanded && panel === 'view') {
      setShowSearchResults(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setUploadedFile(file);
  };

  const handleDownloadTemplate = () => {
    alert('Downloading location template...');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const requiredFields = ['hierarchy', 'locationName', 'locationCode'];
    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({
      selectMode: 'Interface',
      hierarchy: '',
      reportingHierarchy: '',
      country: '',
      region: '',
      state: '',
      city: '',
      locationName: '',
      locationCode: '',
    });
    setUploadedFile(null);
    setError('');
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    setShowSearchResults(true);
    setPage(0);
  };

  const handleClearSearch = () => {
    setSearchFilters({
      type: '',
      hierarchy: '',
      locationCode: '',
      locationName: '',
    });
    setShowSearchResults(false);
  };

  const handleStatusToggle = (id: string, currentStatus: boolean) => {
    console.log(`Toggling status for ID: ${id} to ${!currentStatus}`);
  };

  const handleEdit = (row: any) => {
    console.log('Edit row:', row);
  };

  // Mock data for dropdowns
  const hierarchyOptions = [
    { value: 'hierarchy1', label: 'Hierarchy 1' },
    { value: 'hierarchy2', label: 'Hierarchy 2' },
  ];
  const reportingHierarchyOptions = [
    { value: 'rh1', label: 'Reporting Hierarchy 1' },
    { value: 'rh2', label: 'Reporting Hierarchy 2' },
  ];
  const countryOptions = [
    { value: 'india', label: 'India' },
    { value: 'usa', label: 'USA' },
  ];
  const regionOptions = [
    { value: 'north', label: 'North' },
    { value: 'south', label: 'South' },
    { value: 'east', label: 'East' },
    { value: 'west', label: 'West' },
  ];
  const stateOptions = [
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'gujarat', label: 'Gujarat' },
  ];
  const cityOptions = [
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'pune', label: 'Pune' },
  ];
  const typeOptions = [
    { value: 'type1', label: 'Type 1' },
    { value: 'type2', label: 'Type 2' },
  ];

  // Mock data for the grid
  const mockLocationData = [
    {
      id: '1',
      hierarchy: 'Hierarchy 1',
      locationName: 'Location A',
      locationCode: 'LOC001',
      username: 'user_a',
      parentLocation: 'Parent Location X',
      parentUserName: 'parent_user_x',
      status: true,
    },
    {
      id: '2',
      hierarchy: 'Hierarchy 2',
      locationName: 'Location B',
      locationCode: 'LOC002',
      username: 'user_b',
      parentLocation: 'Parent Location Y',
      parentUserName: 'parent_user_y',
      status: false,
    },
    {
      id: '3',
      hierarchy: 'Hierarchy 1',
      locationName: 'Location C',
      locationCode: 'LOC003',
      username: 'user_c',
      parentLocation: 'Parent Location X',
      parentUserName: 'parent_user_x',
      status: true,
    },
  ];

  const filteredRows = mockLocationData.filter((row) => {
    return (
      (searchFilters.type === '' || true) &&
      (searchFilters.hierarchy === '' || row.hierarchy === searchFilters.hierarchy) &&
      (searchFilters.locationCode === '' || row.locationCode.includes(searchFilters.locationCode)) &&
      (searchFilters.locationName === '' || row.locationName.includes(searchFilters.locationName))
    );
  });

  const displayedRows = filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const totalRecords = filteredRows.length;

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleUpload = () => {
    if (!uploadedFile) {
      setError('Please select a file first.');
      return;
    }
    setError('');
    setSuccess(false);
    console.log('Uploading file:', uploadedFile.name);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 1 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 1 }}>
          {formData.selectMode === 'Batch' ? 'File uploaded successfully!' : 'Location created successfully!'}
        </Alert>
      )}

      {/* Create Location Accordion - Single Line */}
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
              Create Location
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create Location Card - Appears below accordion when expanded */}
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
            {formData.selectMode === 'Batch' ? (
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    mb: 2,
                    gap: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1, minWidth: 300 }}>
                    <Button
                      variant="contained"
                      onClick={() => fileInputRef.current?.click()}
                      startIcon={<CloudUpload />}
                      size="small"
                      sx={{ px: 2, py: 0.75, fontWeight: 600 }}
                    >
                      Choose File
                    </Button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                      accept=".xlsx, .xls, .csv"
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: uploadedFile ? 'text.primary' : 'text.secondary',
                        fontSize: '0.875rem',
                      }}
                    >
                      {uploadedFile ? uploadedFile.name : 'No file selected'}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    startIcon={<Download />}
                    component={Link}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleDownloadTemplate();
                    }}
                    size="small"
                    sx={{ textTransform: 'none', fontWeight: 600, px: 2, py: 0.75 }}
                  >
                    Download Template
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
                  <Button variant="outlined" onClick={handleCancel} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleUpload}
                    size="small"
                    disabled={!uploadedFile}
                    sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                  >
                    Upload
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={1.5} sx={{ mb: 2 }}>
                  <Grid item xs={12}>
                    <FormControl component="fieldset">
                      <FormLabel component="legend" sx={{ mb: 0.75, fontWeight: 500, fontSize: '0.875rem' }}>
                        Select Mode
                      </FormLabel>
                      <RadioGroup
                        row
                        value={formData.selectMode}
                        onChange={(e) => handleInputChange('selectMode', e.target.value)}
                      >
                        <FormControlLabel value="Interface" control={<Radio size="small" />} label="Interface" />
                        <FormControlLabel value="Batch" control={<Radio size="small" />} label="Batch" />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Hierarchy *"
                      select
                      required
                      value={formData.hierarchy}
                      onChange={(e) => handleInputChange('hierarchy', e.target.value)}
                    >
                      {hierarchyOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Reporting Hierarchy"
                      select
                      value={formData.reportingHierarchy}
                      onChange={(e) => handleInputChange('reportingHierarchy', e.target.value)}
                    >
                      {reportingHierarchyOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Country"
                      select
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                    >
                      {countryOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Region"
                      select
                      value={formData.region}
                      onChange={(e) => handleInputChange('region', e.target.value)}
                    >
                      {regionOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="State"
                      select
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                    >
                      {stateOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="City"
                      select
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                    >
                      {cityOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Location Name *"
                      required
                      value={formData.locationName}
                      onChange={(e) => handleInputChange('locationName', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Location Code *"
                      required
                      value={formData.locationCode}
                      onChange={(e) => handleInputChange('locationCode', e.target.value)}
                    />
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
                  <Button variant="outlined" onClick={handleCancel} size="small" sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    size="small"
                    sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                  >
                    {loading ? 'Saving...' : 'Save'}
                  </Button>
                </Box>
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {/* View Location Accordion - Single Line */}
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
              View Location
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
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Type"
                  name="type"
                  select
                  value={searchFilters.type}
                  onChange={handleSearchChange}
                  size="small"
                >
                  <MenuItem value="">All</MenuItem>
                  {typeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Hierarchy"
                  name="hierarchy"
                  select
                  value={searchFilters.hierarchy}
                  onChange={handleSearchChange}
                  size="small"
                >
                  <MenuItem value="">All</MenuItem>
                  {hierarchyOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Location Code"
                  name="locationCode"
                  value={searchFilters.locationCode}
                  onChange={handleSearchChange}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  label="Location Name"
                  name="locationName"
                  value={searchFilters.locationName}
                  onChange={handleSearchChange}
                  size="small"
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
      )}

      {/* Location List Card - Appears below search when search is clicked */}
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
              <Table stickyHeader aria-label="location table">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      S.No
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Hierarchy
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Location Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Location Code
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Username
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Parent Location
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa', color: '#8392ab', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #dee2e6' }}>
                      Parent User Name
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
                      <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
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
                          {row.hierarchy}
                        </TableCell>
                        <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                          {row.locationName}
                        </TableCell>
                        <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                          {row.locationCode}
                        </TableCell>
                        <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                          {row.username}
                        </TableCell>
                        <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                          {row.parentLocation}
                        </TableCell>
                        <TableCell sx={{ py: 1.5, fontSize: '0.875rem', color: '#344767', borderBottom: '1px solid #dee2e6' }}>
                          {row.parentUserName}
                        </TableCell>
                        <TableCell align="center" sx={{ py: 1.5, fontSize: '0.875rem', borderBottom: '1px solid #dee2e6' }}>
                          <SwitchFormControlLabel
                            control={
                              <Switch
                                checked={row.status}
                                onChange={() => handleStatusToggle(row.id, row.status)}
                                name={`status-${row.id}`}
                                color="primary"
                                size="small"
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
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                Total Records: {totalRecords}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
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
                <IconButton onClick={() => setPage(0)} disabled={page === 0} size="small">
                  <FirstPage fontSize="small" />
                </IconButton>
                <IconButton onClick={() => setPage((prev) => Math.max(0, prev - 1))} disabled={page === 0} size="small">
                  <KeyboardArrowLeft fontSize="small" />
                </IconButton>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                  Page {page + 1} of {Math.ceil(totalRecords / rowsPerPage) || 1}
                </Typography>
                <IconButton
                  onClick={() => setPage((prev) => Math.min(Math.ceil(totalRecords / rowsPerPage) - 1, prev + 1))}
                  disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}
                  size="small"
                >
                  <KeyboardArrowRight fontSize="small" />
                </IconButton>
                <IconButton
                  onClick={() => setPage(Math.ceil(totalRecords / rowsPerPage) - 1)}
                  disabled={page >= Math.ceil(totalRecords / rowsPerPage) - 1}
                  size="small"
                >
                  <LastPage fontSize="small" />
                </IconButton>
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontSize: '0.875rem' }}>
                  Jump to Page:
                </Typography>
                <TextField
                  type="number"
                  value={page + 1}
                  onChange={(e) => {
                    const pageNum = parseInt(e.target.value, 10);
                    if (!isNaN(pageNum) && pageNum > 0 && pageNum <= Math.ceil(totalRecords / rowsPerPage)) {
                      setPage(pageNum - 1);
                    }
                  }}
                  size="small"
                  sx={{ width: 60 }}
                  inputProps={{ min: 1, max: Math.ceil(totalRecords / rowsPerPage) || 1 }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default LocationPage;
