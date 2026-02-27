import { useState, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Link,
  Alert,
} from '@mui/material';
import { CloudUpload, Download } from '@mui/icons-material';

const CreateTargetPage = () => {
  const [formData, setFormData] = useState({
    action: '',
    targetName: '',
    targetFor: '',
    targetCategory: '',
    region: '',
    state: '',
    city: '',
    targetType: '',
    targetBasedOn: '',
    targetFrom: '',
    targetTo: '',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setUploadedFile(file);
  };

  const handleDownloadTemplate = () => {
    // TODO: Implement actual template download logic
    alert('Downloading target template...');
  };

  const handleDownloadReference = () => {
    // TODO: Implement actual reference download logic
    alert('Downloading reference code...');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    const requiredFields = [
      'action',
      'targetName',
      'targetFor',
      'targetCategory',
      'targetType',
      'targetBasedOn',
      'targetFrom',
      'targetTo',
    ];

    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({
      action: '',
      targetName: '',
      targetFor: '',
      targetCategory: '',
      region: '',
      state: '',
      city: '',
      targetType: '',
      targetBasedOn: '',
      targetFrom: '',
      targetTo: '',
    });
    setUploadedFile(null);
    setError('');
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Target created successfully!
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        {/* Create Target Section */}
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
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Action *"
                      select
                      required
                      value={formData.action}
                      onChange={(e) => handleInputChange('action', e.target.value)}
                    >
                      <MenuItem value="create">Create</MenuItem>
                      <MenuItem value="update">Update</MenuItem>
                      <MenuItem value="delete">Delete</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target Name *"
                      required
                      value={formData.targetName}
                      onChange={(e) => handleInputChange('targetName', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target For *"
                      select
                      required
                      value={formData.targetFor}
                      onChange={(e) => handleInputChange('targetFor', e.target.value)}
                    >
                      <MenuItem value="user">User</MenuItem>
                      <MenuItem value="channel">Channel</MenuItem>
                      <MenuItem value="retailer">Retailer</MenuItem>
                      <MenuItem value="product">Product</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target Category *"
                      select
                      required
                      value={formData.targetCategory}
                      onChange={(e) => handleInputChange('targetCategory', e.target.value)}
                    >
                      <MenuItem value="sales">Sales</MenuItem>
                      <MenuItem value="volume">Volume</MenuItem>
                      <MenuItem value="revenue">Revenue</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Region"
                      select
                      value={formData.region}
                      onChange={(e) => handleInputChange('region', e.target.value)}
                    >
                      <MenuItem value="north">North</MenuItem>
                      <MenuItem value="south">South</MenuItem>
                      <MenuItem value="east">East</MenuItem>
                      <MenuItem value="west">West</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="State"
                      select
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                    >
                      <MenuItem value="state1">State 1</MenuItem>
                      <MenuItem value="state2">State 2</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="City"
                      select
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                    >
                      <MenuItem value="city1">City 1</MenuItem>
                      <MenuItem value="city2">City 2</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target Type *"
                      select
                      required
                      value={formData.targetType}
                      onChange={(e) => handleInputChange('targetType', e.target.value)}
                    >
                      <MenuItem value="monthly">Monthly</MenuItem>
                      <MenuItem value="quarterly">Quarterly</MenuItem>
                      <MenuItem value="yearly">Yearly</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target Based On *"
                      select
                      required
                      value={formData.targetBasedOn}
                      onChange={(e) => handleInputChange('targetBasedOn', e.target.value)}
                    >
                      <MenuItem value="value">Value</MenuItem>
                      <MenuItem value="volume">Volume</MenuItem>
                      <MenuItem value="quantity">Quantity</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target From *"
                      type="date"
                      required
                      value={formData.targetFrom}
                      onChange={(e) => handleInputChange('targetFrom', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Target To *"
                      type="date"
                      required
                      value={formData.targetTo}
                      onChange={(e) => handleInputChange('targetTo', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Templates Section */}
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
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        component={Link}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDownloadTemplate();
                        }}
                        sx={{
                          textTransform: 'none',
                          fontWeight: 600,
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          '&:hover': {
                            borderColor: 'primary.dark',
                            bgcolor: 'rgba(94, 114, 228, 0.04)',
                          },
                        }}
                      >
                        Download Target Template
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        component={Link}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDownloadReference();
                        }}
                        sx={{
                          textTransform: 'none',
                          fontWeight: 600,
                          borderColor: 'primary.main',
                          color: 'primary.main',
                          '&:hover': {
                            borderColor: 'primary.dark',
                            bgcolor: 'rgba(94, 114, 228, 0.04)',
                          },
                        }}
                      >
                        Reference Code
                      </Button>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        accept=".xlsx, .xls, .csv"
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CloudUpload />}
                        onClick={() => fileInputRef.current?.click()}
                        sx={{ textTransform: 'none', mt: 0.5 }}
                      >
                        {uploadedFile ? uploadedFile.name : 'Uploaded File'}
                      </Button>
                      {uploadedFile && (
                        <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                          {uploadedFile.name}
                        </Typography>
                      )}
                    </Box>
                  </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Actions Section */}
        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 1.5 }}>
          <Button
            variant="outlined"
            onClick={handleCancel}
            size="small"
            sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            size="small"
            sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
          >
            {loading ? 'Processing...' : 'Proceed'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default CreateTargetPage;
