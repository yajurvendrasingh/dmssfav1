import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Link,
  Alert,
  TextField,
  MenuItem,
  Grid,
  CircularProgress,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';
import WarehouseIcon from '@mui/icons-material/Warehouse';

const GRNUploadPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResults, setUploadResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [warehouse, setWarehouse] = useState('');
  const [grnNumber, setGrnNumber] = useState('');
  const [grnDate, setGrnDate] = useState(new Date().toISOString().split('T')[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock warehouses - replace with API call
  const warehouses = [
    { id: '1', name: 'Main Warehouse - Mumbai', code: 'WH-MUM-001' },
    { id: '2', name: 'Warehouse - Delhi', code: 'WH-DEL-001' },
    { id: '3', name: 'Warehouse - Bangalore', code: 'WH-BLR-001' },
    { id: '4', name: 'Warehouse - Chennai', code: 'WH-CHE-001' },
  ];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadResults([]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a file first.');
      return;
    }
    if (!warehouse) {
      alert('Please select a warehouse.');
      return;
    }
    if (!grnNumber) {
      alert('Please enter GRN number.');
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const formData = new FormData();
      // formData.append('file', selectedFile);
      // formData.append('warehouseId', warehouse);
      // formData.append('grnNumber', grnNumber);
      // formData.append('grnDate', grnDate);
      // const response = await api.post('/inventory/grn/upload', formData, {
      //   headers: { 'Content-Type': 'multipart/form-data' },
      // });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setUploadResults([
        { 
          fileName: selectedFile.name, 
          status: 'Success', 
          message: `GRN ${grnNumber} uploaded successfully for warehouse ${warehouses.find(w => w.id === warehouse)?.name}.`,
          itemsProcessed: 45,
        },
      ]);
      
      // Reset form
      setSelectedFile(null);
      setWarehouse('');
      setGrnNumber('');
      setGrnDate(new Date().toISOString().split('T')[0]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      setUploadResults([
        { 
          fileName: selectedFile.name, 
          status: 'Error', 
          message: 'Failed to upload GRN. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Card 
        elevation={0} 
        sx={{ 
          border: '1px solid', 
          borderColor: 'divider', 
          borderRadius: 3,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <WarehouseIcon sx={{ fontSize: 28, color: '#5e72e4' }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#344767' }}>
              Goods Receipt Note (GRN) Upload
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
            Upload inventory received at warehouse using GRN. The file should contain goods receipt details for warehouse stock management.
          </Alert>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Select Warehouse *"
                value={warehouse}
                onChange={(e) => setWarehouse(e.target.value)}
                size="small"
                required
              >
                <MenuItem value="">Select Warehouse</MenuItem>
                {warehouses.map((wh) => (
                  <MenuItem key={wh.id} value={wh.id}>
                    {wh.name} ({wh.code})
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="GRN Number *"
                value={grnNumber}
                onChange={(e) => setGrnNumber(e.target.value)}
                size="small"
                required
                placeholder="GRN-001"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                type="date"
                label="GRN Date *"
                value={grnDate}
                onChange={(e) => setGrnDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
                required
              />
            </Grid>
          </Grid>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ mb: 2, fontWeight: 500, color: '#344767' }}>
              Upload an Excel file with GRN data. The file should contain the following columns:
            </Typography>
            <Box component="ul" sx={{ pl: 3, mb: 3, color: '#8392ab' }}>
              <li>SKU Code</li>
              <li>Product Name</li>
              <li>Batch No. (if applicable)</li>
              <li>Expiry Date (if applicable)</li>
              <li>Quantity Received</li>
              <li>Unit Price</li>
              <li>MRP</li>
              <li>Supplier/Manufacturer</li>
              <li>Invoice Number (optional)</li>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              component={Link}
              href="#"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                borderColor: '#dee2e6',
                color: '#344767',
                '&:hover': {
                  borderColor: '#5e72e4',
                  bgcolor: 'rgba(94, 114, 228, 0.04)',
                },
              }}
            >
              Download Template
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Button
              variant="contained"
              onClick={() => fileInputRef.current?.click()}
              startIcon={<CloudUploadIcon />}
              disabled={!warehouse}
              sx={{
                px: 3,
                py: 1.5,
                fontWeight: 600,
                bgcolor: '#5e72e4',
                '&:hover': { bgcolor: '#4c63d2' },
                textTransform: 'none',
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
            <Typography variant="body1" sx={{ fontWeight: 500, color: selectedFile ? '#344767' : '#8392ab' }}>
              {selectedFile ? selectedFile.name : 'No file selected'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              onClick={handleUpload}
              disabled={!selectedFile || !warehouse || !grnNumber || loading}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
                bgcolor: '#5e72e4',
                '&:hover': { bgcolor: '#4c63d2' },
                textTransform: 'none',
              }}
            >
              {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} sx={{ color: '#fff' }} />
                  Uploading...
                </Box>
              ) : (
                'Upload GRN'
              )}
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                setSelectedFile(null);
                setWarehouse('');
                setGrnNumber('');
                setGrnDate(new Date().toISOString().split('T')[0]);
                setUploadResults([]);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              disabled={loading}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
                textTransform: 'none',
                borderColor: '#dee2e6',
                color: '#344767',
                '&:hover': {
                  borderColor: '#5e72e4',
                  bgcolor: 'rgba(94, 114, 228, 0.04)',
                },
              }}
            >
              Cancel
            </Button>
          </Box>

          {uploadResults.length > 0 && (
            <Alert 
              severity={uploadResults[0].status === 'Success' ? 'success' : 'error'} 
              sx={{ mt: 3, borderRadius: 2 }}
            >
              {uploadResults[0].message}
              {uploadResults[0].itemsProcessed && (
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  Items processed: {uploadResults[0].itemsProcessed}
                </Typography>
              )}
            </Alert>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default GRNUploadPage;
