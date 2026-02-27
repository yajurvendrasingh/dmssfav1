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
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Alert,
} from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import BatchUploadRetailerPage from './BatchUploadRetailerPage';

const CreateRetailerPage = () => {
  const [formData, setFormData] = useState({
    // Organization Details
    selectMode: 'Interface',
    retailerType: '',
    retailerCategory: '',
    parentSalesChannel: '',
    reportingHierarchyName: '',
    salesman: '',
    isDOnCounter: 'No',
    isChild: 'No',
    contactPerson: '',

    // Business Details
    openingStockDate: '',
    counterPotentialValue: '',
    counterPotentialVolume: '',

    // Retailer Details
    retailerName: '',
    retailerCode: '', // Auto Generated
    mobileNo: '',
    emailId: '',
    country: '',
    state: '',
    city: '',
    pinCode: '',
    addressLine1: '',
    addressLine2: '',

    // Banking Details
    nameOfBank: '',
    accountHolderName: '',
    bankAccountNumber: '',
    branchLocation: '',
    ifscCode: '',

    // Geolocation
    latitude: '',
    longitude: '',

    // KYC
    gstNo: '',
    panNo: '',
  });

  const [gstFile, setGstFile] = useState<File | null>(null);
  const [panFile, setPanFile] = useState<File | null>(null);
  const gstFileInputRef = useRef<HTMLInputElement>(null);
  const panFileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleGstFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setGstFile(file);
  };

  const handlePanFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setPanFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    const requiredFields = [
      'retailerType',
      'retailerCategory',
      'parentSalesChannel',
      'reportingHierarchyName',
      'contactPerson',
      'openingStockDate',
      'counterPotentialValue',
      'counterPotentialVolume',
      'retailerName',
      'mobileNo',
      'emailId',
      'country',
      'state',
      'city',
      'pinCode',
      'addressLine1',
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
      selectMode: 'Interface',
      retailerType: '',
      retailerCategory: '',
      parentSalesChannel: '',
      reportingHierarchyName: '',
      salesman: '',
      isDOnCounter: 'No',
      isChild: 'No',
      contactPerson: '',
      openingStockDate: '',
      counterPotentialValue: '',
      counterPotentialVolume: '',
      retailerName: '',
      retailerCode: '',
      mobileNo: '',
      emailId: '',
      country: '',
      state: '',
      city: '',
      pinCode: '',
      addressLine1: '',
      addressLine2: '',
      nameOfBank: '',
      accountHolderName: '',
      bankAccountNumber: '',
      branchLocation: '',
      ifscCode: '',
      latitude: '',
      longitude: '',
      gstNo: '',
      panNo: '',
    });
    setGstFile(null);
    setPanFile(null);
    setError('');
    setSuccess(false);
    if (gstFileInputRef.current) gstFileInputRef.current.value = '';
    if (panFileInputRef.current) panFileInputRef.current.value = '';
  };

  // If Batch mode is selected, show batch upload page
  if (formData.selectMode === 'Batch') {
    return (
      <Box>
        <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 1.5 }}>
          <CardContent sx={{ p: 2 }}>
            <FormControl component="fieldset">
              <FormLabel component="legend" sx={{ mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
                Select Mode
              </FormLabel>
              <RadioGroup
                row
                value={formData.selectMode}
                onChange={(e) => handleInputChange('selectMode', e.target.value)}
              >
                <FormControlLabel value="Interface" control={<Radio />} label="Interface" />
                <FormControlLabel value="Batch" control={<Radio />} label="Batch" />
              </RadioGroup>
            </FormControl>
          </CardContent>
        </Card>
        <BatchUploadRetailerPage />
      </Box>
    );
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Retailer created successfully!
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {/* Organization Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Organization Details
                </Typography>
                <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
                    Select Mode
                  </FormLabel>
                  <RadioGroup
                    row
                    value={formData.selectMode}
                    onChange={(e) => handleInputChange('selectMode', e.target.value)}
                  >
                    <FormControlLabel value="Interface" control={<Radio />} label="Interface" />
                    <FormControlLabel value="Batch" control={<Radio />} label="Batch" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Retailer Type *"
                  select
                  required
                  value={formData.retailerType}
                  onChange={(e) => handleInputChange('retailerType', e.target.value)}
                >
                  <MenuItem value="type1">Type 1</MenuItem>
                  <MenuItem value="type2">Type 2</MenuItem>
                  <MenuItem value="type3">Type 3</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Retailer Category *"
                  select
                  required
                  value={formData.retailerCategory}
                  onChange={(e) => handleInputChange('retailerCategory', e.target.value)}
                >
                  <MenuItem value="category1">Category 1</MenuItem>
                  <MenuItem value="category2">Category 2</MenuItem>
                  <MenuItem value="category3">Category 3</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Parent Sales Channel *"
                  select
                  required
                  value={formData.parentSalesChannel}
                  onChange={(e) => handleInputChange('parentSalesChannel', e.target.value)}
                >
                  <MenuItem value="parent1">Parent Channel 1</MenuItem>
                  <MenuItem value="parent2">Parent Channel 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Reporting Hierarchy Name *"
                  select
                  required
                  value={formData.reportingHierarchyName}
                  onChange={(e) => handleInputChange('reportingHierarchyName', e.target.value)}
                >
                  <MenuItem value="hierarchy1">Hierarchy 1</MenuItem>
                  <MenuItem value="hierarchy2">Hierarchy 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Salesman"
                  select
                  value={formData.salesman}
                  onChange={(e) => handleInputChange('salesman', e.target.value)}
                >
                  <MenuItem value="salesman1">Salesman 1</MenuItem>
                  <MenuItem value="salesman2">Salesman 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
                    Is D on Counter
                  </FormLabel>
                  <RadioGroup
                    row
                    value={formData.isDOnCounter}
                    onChange={(e) => handleInputChange('isDOnCounter', e.target.value)}
                  >
                    <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                    <FormControlLabel value="No" control={<Radio />} label="No" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ mb: 0.5, fontWeight: 500, fontSize: '0.875rem' }}>
                    Is Child
                  </FormLabel>
                  <RadioGroup
                    row
                    value={formData.isChild}
                    onChange={(e) => handleInputChange('isChild', e.target.value)}
                  >
                    <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                    <FormControlLabel value="No" control={<Radio />} label="No" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Contact Person *"
                  required
                  value={formData.contactPerson}
                  onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                />
              </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Business Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Business Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Opening Stock Date *"
                      type="date"
                      required
                      value={formData.openingStockDate}
                      onChange={(e) => handleInputChange('openingStockDate', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Counter Potential (Value) *"
                      type="number"
                      required
                      value={formData.counterPotentialValue}
                      onChange={(e) => handleInputChange('counterPotentialValue', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Counter Potential (Volume) *"
                      type="number"
                      required
                      value={formData.counterPotentialVolume}
                      onChange={(e) => handleInputChange('counterPotentialVolume', e.target.value)}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Retailer Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Retailer Details
                </Typography>
                <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Retailer Name *"
                  required
                  value={formData.retailerName}
                  onChange={(e) => handleInputChange('retailerName', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Retailer Code"
                  value={formData.retailerCode}
                  disabled
                  helperText="Auto Generated"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Mobile No. *"
                  required
                  value={formData.mobileNo}
                  onChange={(e) => handleInputChange('mobileNo', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Email ID *"
                  type="email"
                  required
                  value={formData.emailId}
                  onChange={(e) => handleInputChange('emailId', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Country *"
                  select
                  required
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                >
                  <MenuItem value="india">India</MenuItem>
                  <MenuItem value="usa">USA</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="State *"
                  select
                  required
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                >
                  <MenuItem value="state1">State 1</MenuItem>
                  <MenuItem value="state2">State 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="City *"
                  select
                  required
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                >
                  <MenuItem value="city1">City 1</MenuItem>
                  <MenuItem value="city2">City 2</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Pin Code *"
                  required
                  value={formData.pinCode}
                  onChange={(e) => handleInputChange('pinCode', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Address Line 1 *"
                  required
                  value={formData.addressLine1}
                  onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Address Line 2"
                  value={formData.addressLine2}
                  onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                />
              </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Banking Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Banking Details
                </Typography>
                <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Name of Bank"
                  value={formData.nameOfBank}
                  onChange={(e) => handleInputChange('nameOfBank', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Account Holder Name"
                  value={formData.accountHolderName}
                  onChange={(e) => handleInputChange('accountHolderName', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Bank Account Number"
                  value={formData.bankAccountNumber}
                  onChange={(e) => handleInputChange('bankAccountNumber', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Branch Location"
                  value={formData.branchLocation}
                  onChange={(e) => handleInputChange('branchLocation', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="IFSC Code"
                  value={formData.ifscCode}
                  onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                />
              </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Geolocation */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  Geolocation
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Latitude"
                      type="number"
                      value={formData.latitude}
                      onChange={(e) => handleInputChange('latitude', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Longitude"
                      type="number"
                      value={formData.longitude}
                      onChange={(e) => handleInputChange('longitude', e.target.value)}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* KYC */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, fontSize: '0.95rem' }}>
                  KYC
                </Typography>
                <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="GST No."
                  value={formData.gstNo}
                  onChange={(e) => handleInputChange('gstNo', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box>
                  <input
                    type="file"
                    ref={gstFileInputRef}
                    onChange={handleGstFileChange}
                    style={{ display: 'none' }}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<CloudUpload />}
                    onClick={() => gstFileInputRef.current?.click()}
                    sx={{ textTransform: 'none', mt: 0.5 }}
                  >
                    {gstFile ? gstFile.name : 'GST Upload'}
                  </Button>
                  {gstFile && (
                    <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                      {gstFile.name}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="PAN No."
                  value={formData.panNo}
                  onChange={(e) => handleInputChange('panNo', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box>
                  <input
                    type="file"
                    ref={panFileInputRef}
                    onChange={handlePanFileChange}
                    style={{ display: 'none' }}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<CloudUpload />}
                    onClick={() => panFileInputRef.current?.click()}
                    sx={{ textTransform: 'none', mt: 0.5 }}
                  >
                    {panFile ? panFile.name : 'PAN Upload'}
                  </Button>
                  {panFile && (
                    <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                      {panFile.name}
                    </Typography>
                  )}
                </Box>
              </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2, mb: 1.5 }}>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleCancel}
            size="medium"
            sx={{ px: 3, py: 1, fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="medium"
            disabled={loading}
            sx={{ px: 3, py: 1, fontWeight: 600 }}
          >
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default CreateRetailerPage;

