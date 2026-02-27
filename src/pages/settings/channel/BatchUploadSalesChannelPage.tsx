import { useState, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Link,
  Alert,
} from '@mui/material';
import { CloudUpload, Download } from '@mui/icons-material';

const BatchUploadSalesChannelPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResults, setUploadResults] = useState<Array<{ fileName: string; status: string; message: string }>>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      setSelectedFile(file);
      setUploadResults([]);
      setError('');
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownloadTemplate = () => {
    // TODO: Implement actual template download logic
    alert('Downloading sales channel template...');
  };

  const handleDownloadReference = () => {
    // TODO: Implement actual reference download logic
    alert('Downloading sales channel reference...');
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }
    setError('');
    setSuccess(false);
    // TODO: Replace with actual API call
    console.log('Uploading file:', selectedFile.name);
    setUploadResults([
      { fileName: selectedFile.name, status: 'Success', message: 'Uploaded successfully.' },
    ]);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadResults([]);
    setError('');
    setSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
          File uploaded successfully!
        </Alert>
      )}

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          {/* File Upload Section */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              mb: 4,
              gap: 3,
            }}
          >
            {/* Left Group: File Input */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 300 }}>
              <Button
                variant="contained"
                onClick={handleChooseFileClick}
                startIcon={<CloudUpload />}
                sx={{
                  px: 3,
                  py: 1.5,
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

            {/* Right Group: Download Links */}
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
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    bgcolor: 'rgba(99, 102, 241, 0.04)',
                  },
                }}
              >
                Download Template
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
                    bgcolor: 'rgba(99, 102, 241, 0.04)',
                  },
                }}
              >
                Download Reference
              </Button>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleCancel}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpload}
              size="large"
              disabled={!selectedFile}
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
              }}
            >
              Upload
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Upload Results */}
      {uploadResults.length > 0 && (
        <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, mt: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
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
};

export default BatchUploadSalesChannelPage;

