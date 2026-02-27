import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Alert,
} from '@mui/material';
import { CloudUpload, Download } from '@mui/icons-material';

const ProductUploadPage = () => {
  const [uploadType, setUploadType] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadResults, setUploadResults] = useState<{
    totalRows: number;
    successRows: number;
    failedRows: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadTypeOptions = [
    'Brand',
    'Category',
    'Subcategory',
    'Model',
    'Color',
    'SKU',
    'Focus Model',
  ];

  const handleUploadTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadType(e.target.value);
    setSelectedFile(null);
    setError('');
    setSuccess(false);
    setUploadResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      setSelectedFile(file);
      setError('');
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownloadTemplate = () => {
    if (!uploadType) {
      setError('Please select an Upload Type first.');
      return;
    }
    alert(`Downloading ${uploadType} Template...`);
    // TODO: Implement actual template download logic
  };

  const handleDownloadReference = () => {
    if (!uploadType) {
      setError('Please select an Upload Type first.');
      return;
    }
    alert(`Downloading ${uploadType} Reference Code...`);
    // TODO: Implement actual reference code download logic
  };

  const handleUpload = async () => {
    if (!uploadType) {
      setError('Please select an Upload Type.');
      return;
    }
    if (!selectedFile) {
      setError('Please select a file to upload.');
      return;
    }

    setError('');
    setLoading(true);
    setSuccess(false);
    setUploadResults(null);

    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setUploadResults({
        totalRows: 100,
        successRows: 95,
        failedRows: 5,
      });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const handleCancel = () => {
    setUploadType('');
    setSelectedFile(null);
    setError('');
    setSuccess(false);
    setUploadResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadErrorFile = () => {
    alert('Downloading error file...');
    // TODO: Implement actual error file download logic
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
          File uploaded successfully!
        </Alert>
      )}

      <Box>
        <Grid container spacing={1.5} sx={{ mb: 2 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                label="Upload Type *"
                select
                required
                value={uploadType}
                onChange={handleUploadTypeChange}
              >
                {uploadTypeOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>

          {/* Templates Section */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#344767', fontSize: '0.875rem' }}>
              Templates
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                startIcon={<Download />}
                onClick={handleDownloadTemplate}
                disabled={!uploadType}
                size="small"
                sx={{ textTransform: 'none', fontWeight: 600, px: 2, py: 0.75 }}
              >
                Download Template
              </Button>
              <Button
                variant="outlined"
                startIcon={<Download />}
                onClick={handleDownloadReference}
                disabled={!uploadType}
                size="small"
                sx={{ textTransform: 'none', fontWeight: 600, px: 2, py: 0.75 }}
              >
                Download Reference Code
              </Button>
            </Box>
          </Box>

          {/* File Upload Section */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#344767', fontSize: '0.875rem' }}>
              File Upload
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={handleChooseFileClick}
                startIcon={<CloudUpload />}
                disabled={!uploadType}
                size="small"
                sx={{ textTransform: 'none', fontWeight: 600, px: 2, py: 0.75 }}
              >
                Choose File
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept=".xlsx,.xls,.csv"
              />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: selectedFile ? 'text.primary' : 'text.secondary',
                  fontSize: '0.875rem',
                }}
              >
                {selectedFile ? selectedFile.name : 'No file selected'}
              </Typography>
            </Box>
          </Box>

          {/* Upload Results */}
          {uploadResults && (
            <Box sx={{ mb: 2, p: 1.5, bgcolor: '#f8f9fa', borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#344767', fontSize: '0.875rem' }}>
                Upload Results
              </Typography>
              <Grid container spacing={1.5}>
                <Grid item xs={12} sm={4}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Total Rows
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#344767', fontSize: '0.875rem' }}>
                    {uploadResults.totalRows}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Success Rows
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#2dce89', fontSize: '0.875rem' }}>
                    {uploadResults.successRows}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Failed Rows
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#f5365c', fontSize: '0.875rem' }}>
                    {uploadResults.failedRows}
                  </Typography>
                  {uploadResults.failedRows > 0 && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={handleDownloadErrorFile}
                      sx={{ mt: 0.5, textTransform: 'none', fontSize: '0.75rem', py: 0.5, px: 1.5 }}
                    >
                      Download Error File
                    </Button>
                  )}
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end', mt: 2 }}>
            <Button
              variant="outlined"
              onClick={handleCancel}
              size="small"
              sx={{ px: 2.5, py: 0.75, fontWeight: 600 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleUpload}
              disabled={loading || !uploadType || !selectedFile}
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

export default ProductUploadPage;
