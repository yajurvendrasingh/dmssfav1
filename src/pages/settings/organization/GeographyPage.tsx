import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Button,
  Link,
  Alert,
  Accordion,
  AccordionSummary,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  ExpandMore,
  Add,
  Visibility,
} from '@mui/icons-material';
import DataTable from '../../../components/common/DataTable';

const GeographyPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [countryAccordion, setCountryAccordion] = useState<string | false>(false);
  const [stateAccordion, setStateAccordion] = useState<string | false>(false);
  const [cityAccordion, setCityAccordion] = useState<string | false>(false);

  // Upload state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResults, setUploadResults] = useState<Array<{ fileName: string; status: string; message: string }>>([]);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Country state
  const [countryFormData, setCountryFormData] = useState({
    countryName: '',
    countryCode: '',
  });
  const [countryPage, setCountryPage] = useState(0);
  const [countryRowsPerPage, setCountryRowsPerPage] = useState(10);

  // State state
  const [stateFormData, setStateFormData] = useState({
    stateName: '',
    stateCode: '',
    country: '',
  });
  const [statePage, setStatePage] = useState(0);
  const [stateRowsPerPage, setStateRowsPerPage] = useState(10);

  // City state
  const [cityFormData, setCityFormData] = useState({
    cityName: '',
    cityCode: '',
    state: '',
  });
  const [cityPage, setCityPage] = useState(0);
  const [cityRowsPerPage, setCityRowsPerPage] = useState(10);

  // Upload handlers
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      setSelectedFile(file);
      setUploadResults([]);
      setUploadError('');
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownloadTemplate = () => {
    alert('Downloading geography template...');
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setUploadError('Please select a file first.');
      return;
    }
    setUploadError('');
    setUploadSuccess(false);
    console.log('Uploading file:', selectedFile.name);
    setUploadResults([
      { fileName: selectedFile.name, status: 'Success', message: 'Uploaded successfully.' },
    ]);
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  const handleUploadCancel = () => {
    setSelectedFile(null);
    setUploadResults([]);
    setUploadError('');
    setUploadSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Accordion handlers
  const handleCountryAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setCountryAccordion(isExpanded ? panel : false);
  };

  const handleStateAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setStateAccordion(isExpanded ? panel : false);
  };

  const handleCityAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setCityAccordion(isExpanded ? panel : false);
  };

  // Mock data
  const mockCountries = [
    { id: '1', countryName: 'India', countryCode: 'IN' },
    { id: '2', countryName: 'USA', countryCode: 'US' },
    { id: '3', countryName: 'UK', countryCode: 'GB' },
  ];

  const mockStates = [
    { id: '1', stateName: 'Maharashtra', stateCode: 'MH', country: 'India' },
    { id: '2', stateName: 'Gujarat', stateCode: 'GJ', country: 'India' },
    { id: '3', stateName: 'Karnataka', stateCode: 'KA', country: 'India' },
  ];

  const mockCities = [
    { id: '1', cityName: 'Mumbai', cityCode: 'MUM', state: 'Maharashtra' },
    { id: '2', cityName: 'Pune', cityCode: 'PUN', state: 'Maharashtra' },
    { id: '3', cityName: 'Ahmedabad', cityCode: 'AMD', state: 'Gujarat' },
  ];

  // Render Upload Tab
  const renderUploadTab = () => (
    <Box>
      {uploadError && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {uploadError}
        </Alert>
      )}
      {uploadSuccess && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          File uploaded successfully!
        </Alert>
      )}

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
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              mb: 3,
              gap: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 300 }}>
              <Button
                variant="contained"
                onClick={handleChooseFileClick}
                startIcon={<CloudUpload />}
                size="small"
                sx={{
                  px: 2.5,
                  py: 0.75,
                  fontWeight: 600,
                }}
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
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Selected File
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: selectedFile ? 'text.primary' : 'text.secondary',
                  }}
                >
                  {selectedFile ? selectedFile.name : 'No file selected'}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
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
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  px: 2,
                  py: 0.75,
                  '&:hover': {
                    borderColor: 'primary.dark',
                    bgcolor: 'rgba(94, 114, 228, 0.04)',
                  },
                }}
              >
                Download Template
              </Button>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleUploadCancel}
              size="small"
              sx={{
                px: 2.5,
                py: 0.75,
                fontWeight: 600,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleUpload}
              size="small"
              disabled={!selectedFile}
              sx={{
                px: 2.5,
                py: 0.75,
                fontWeight: 600,
              }}
            >
              Upload
            </Button>
          </Box>
        </CardContent>
      </Card>

      {uploadResults.length > 0 && (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            mt: 1.5,
            backgroundColor: '#ffffff',
            boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Upload Results
            </Typography>
            <Box>
              {uploadResults.map((result, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                  <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {result.fileName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Status: {result.status} - {result.message}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );

  // Render Country Tab
  const renderCountryTab = () => (
    <Box>
      <Accordion
        expanded={countryAccordion === 'create'}
        onChange={handleCountryAccordionChange('create')}
        sx={{
          mb: countryAccordion === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: countryAccordion === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: countryAccordion === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: countryAccordion === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: countryAccordion === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: countryAccordion === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create Country
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create Country Card - Appears below accordion when expanded */}
      {countryAccordion === 'create' && (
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
            <Grid container spacing={1.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Country Name *"
                required
                value={countryFormData.countryName}
                onChange={(e) => setCountryFormData({ ...countryFormData, countryName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Country Code *"
                required
                value={countryFormData.countryCode}
                onChange={(e) => setCountryFormData({ ...countryFormData, countryCode: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setCountryFormData({ countryName: '', countryCode: '' })}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
          </CardContent>
        </Card>
      )}

      <Accordion
        expanded={countryAccordion === 'view'}
        onChange={handleCountryAccordionChange('view')}
        sx={{
          mb: countryAccordion === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: countryAccordion === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: countryAccordion === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: countryAccordion === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: countryAccordion === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: countryAccordion === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View Countries
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* View Countries Card - Appears below accordion when expanded */}
      {countryAccordion === 'view' && (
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
            columns={[
              {
                id: 'sNo',
                label: 'S.No',
                minWidth: 50,
                format: (_value: any, _row?: any, index?: number) => (index !== undefined ? countryPage * countryRowsPerPage + index + 1 : 0),
              },
              { id: 'countryName', label: 'Country Name', minWidth: 150 },
              { id: 'countryCode', label: 'Country Code', minWidth: 120 },
            ]}
            rows={mockCountries}
            page={countryPage}
            rowsPerPage={countryRowsPerPage}
            onPageChange={(newPage: number) => setCountryPage(newPage)}
            onRowsPerPageChange={(rowsPerPage: number) => {
              setCountryRowsPerPage(rowsPerPage);
              setCountryPage(0);
            }}
            totalRows={mockCountries.length}
          />
          </CardContent>
        </Card>
      )}
    </Box>
  );

  // Render State Tab
  const renderStateTab = () => (
    <Box>
      <Accordion
        expanded={stateAccordion === 'create'}
        onChange={handleStateAccordionChange('create')}
        sx={{
          mb: stateAccordion === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: stateAccordion === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: stateAccordion === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: stateAccordion === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: stateAccordion === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: stateAccordion === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create State
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create State Card - Appears below accordion when expanded */}
      {stateAccordion === 'create' && (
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
            <Grid container spacing={1.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="State Name *"
                required
                value={stateFormData.stateName}
                onChange={(e) => setStateFormData({ ...stateFormData, stateName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="State Code *"
                required
                value={stateFormData.stateCode}
                onChange={(e) => setStateFormData({ ...stateFormData, stateCode: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Country *"
                select
                required
                value={stateFormData.country}
                onChange={(e) => setStateFormData({ ...stateFormData, country: e.target.value })}
              >
                <MenuItem value="india">India</MenuItem>
                <MenuItem value="usa">USA</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setStateFormData({ stateName: '', stateCode: '', country: '' })}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
          </CardContent>
        </Card>
      )}

      <Accordion
        expanded={stateAccordion === 'view'}
        onChange={handleStateAccordionChange('view')}
        sx={{
          mb: stateAccordion === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: stateAccordion === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: stateAccordion === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: stateAccordion === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: stateAccordion === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: stateAccordion === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View States
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* View States Card - Appears below accordion when expanded */}
      {stateAccordion === 'view' && (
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
            columns={[
              {
                id: 'sNo',
                label: 'S.No',
                minWidth: 50,
                format: (_value: any, _row?: any, index?: number) => (index !== undefined ? statePage * stateRowsPerPage + index + 1 : 0),
              },
              { id: 'stateName', label: 'State Name', minWidth: 150 },
              { id: 'stateCode', label: 'State Code', minWidth: 120 },
              { id: 'country', label: 'Country', minWidth: 120 },
            ]}
            rows={mockStates}
            page={statePage}
            rowsPerPage={stateRowsPerPage}
            onPageChange={(newPage: number) => setStatePage(newPage)}
            onRowsPerPageChange={(rowsPerPage: number) => {
              setStateRowsPerPage(rowsPerPage);
              setStatePage(0);
            }}
            totalRows={mockStates.length}
          />
          </CardContent>
        </Card>
      )}
    </Box>
  );

  // Render City Tab
  const renderCityTab = () => (
    <Box>
      <Accordion
        expanded={cityAccordion === 'create'}
        onChange={handleCityAccordionChange('create')}
        sx={{
          mb: cityAccordion === 'create' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: cityAccordion === 'create' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: cityAccordion === 'create' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: cityAccordion === 'create' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Add sx={{ fontSize: 20, color: cityAccordion === 'create' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: cityAccordion === 'create' ? '#5e72e4' : '#344767',
              }}
            >
              Create City
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* Create City Card - Appears below accordion when expanded */}
      {cityAccordion === 'create' && (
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
            <Grid container spacing={1.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="City Name *"
                required
                value={cityFormData.cityName}
                onChange={(e) => setCityFormData({ ...cityFormData, cityName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="City Code *"
                required
                value={cityFormData.cityCode}
                onChange={(e) => setCityFormData({ ...cityFormData, cityCode: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="State *"
                select
                required
                value={cityFormData.state}
                onChange={(e) => setCityFormData({ ...cityFormData, state: e.target.value })}
              >
                <MenuItem value="maharashtra">Maharashtra</MenuItem>
                <MenuItem value="gujarat">Gujarat</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setCityFormData({ cityName: '', cityCode: '', state: '' })}
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
          </CardContent>
        </Card>
      )}

      <Accordion
        expanded={cityAccordion === 'view'}
        onChange={handleCityAccordionChange('view')}
        sx={{
          mb: cityAccordion === 'view' ? 1.5 : 1.5,
          border: '1px solid',
          borderColor: cityAccordion === 'view' ? '#5e72e4' : 'divider',
          borderRadius: 1,
          boxShadow: cityAccordion === 'view' ? '0 0 0 2px rgba(94, 114, 228, 0.2)' : 'none',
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
              bgcolor: cityAccordion === 'view' ? 'rgba(94, 114, 228, 0.04)' : 'transparent',
            },
            '&:hover': {
              bgcolor: 'rgba(94, 114, 228, 0.04)',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Visibility sx={{ fontSize: 20, color: cityAccordion === 'view' ? '#5e72e4' : '#8392ab' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: cityAccordion === 'view' ? '#5e72e4' : '#344767',
              }}
            >
              View Cities
            </Typography>
          </Box>
        </AccordionSummary>
      </Accordion>

      {/* View Cities Card - Appears below accordion when expanded */}
      {cityAccordion === 'view' && (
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
            columns={[
              {
                id: 'sNo',
                label: 'S.No',
                minWidth: 50,
                format: (_value: any, _row?: any, index?: number) => (index !== undefined ? cityPage * cityRowsPerPage + index + 1 : 0),
              },
              { id: 'cityName', label: 'City Name', minWidth: 150 },
              { id: 'cityCode', label: 'City Code', minWidth: 120 },
              { id: 'state', label: 'State', minWidth: 120 },
            ]}
            rows={mockCities}
            page={cityPage}
            rowsPerPage={cityRowsPerPage}
            onPageChange={(newPage: number) => setCityPage(newPage)}
            onRowsPerPageChange={(rowsPerPage: number) => {
              setCityRowsPerPage(rowsPerPage);
              setCityPage(0);
            }}
            totalRows={mockCities.length}
          />
          </CardContent>
        </Card>
      )}
    </Box>
  );

  return (
    <Box>
      {/* Tabs - Standalone, not in card */}
      <Tabs
        value={tabValue}
        onChange={(_e, newValue) => setTabValue(newValue)}
        sx={{
          borderBottom: 1,
          borderColor: '#e9ecef',
          mb: 2,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            color: '#8392ab',
            minHeight: 48,
            py: 1.5,
            '&.Mui-selected': {
              color: '#5e72e4',
            },
          },
          '& .MuiTabs-indicator': {
            backgroundColor: '#5e72e4',
          },
        }}
      >
        <Tab
          icon={<CloudUpload />}
          iconPosition="start"
          label="Upload"
        />
        <Tab
          icon={<Add />}
          iconPosition="start"
          label="Country"
        />
        <Tab
          icon={<Add />}
          iconPosition="start"
          label="State"
        />
        <Tab
          icon={<Add />}
          iconPosition="start"
          label="City"
        />
      </Tabs>

      {/* Content Area */}
      <Box>
        {tabValue === 0 && renderUploadTab()}
        {tabValue === 1 && renderCountryTab()}
        {tabValue === 2 && renderStateTab()}
        {tabValue === 3 && renderCityTab()}
      </Box>
    </Box>
  );
};

export default GeographyPage;
