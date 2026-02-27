import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Link,
  Alert,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';

const OpeningStockUploadPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadResults, setUploadResults] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadResults([]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert('Please select a file first.');
      return;
    }
    // TODO: Replace with actual API call and Excel parsing
    console.log('Uploading opening stock:', selectedFile.name);
    setUploadResults([
      { fileName: selectedFile.name, status: 'Success', message: 'Opening stock uploaded successfully.' },
    ]);
  };

  return (
    <Box>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Upload an Excel file with opening stock data. The file should contain the following columns:
            </Typography>
            <Box component="ul" sx={{ pl: 3, mb: 3 }}>
              <li>SKU Code</li>
              <li>Location</li>
              <li>Quantity</li>
              <li>Batch No. (if applicable)</li>
              <li>Expiry Date (if applicable)</li>
              <li>MRP</li>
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
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {selectedFile ? selectedFile.name : 'No file selected'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              onClick={handleUpload}
              disabled={!selectedFile}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
              }}
            >
              Upload Opening Stock
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                setSelectedFile(null);
                setUploadResults([]);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 600,
              }}
            >
              Cancel
            </Button>
          </Box>

          {uploadResults.length > 0 && (
            <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
              {uploadResults[0].message}
            </Alert>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default OpeningStockUploadPage;

