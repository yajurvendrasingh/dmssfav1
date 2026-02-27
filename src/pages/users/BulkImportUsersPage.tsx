import { useState, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  Link,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
const BulkImportUsersPage = () => {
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

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert('Please select a file first.');
      return;
    }
    
    // TODO: Replace with actual API call and Excel parsing
    console.log('Uploading file:', selectedFile.name);
    setUploadResults([
      { fileName: selectedFile.name, status: 'Success', message: 'Users imported successfully.' },
    ]);
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadResults([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Bulk Import Users
      </Typography>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Upload an Excel file to import multiple users at once. The file should contain the following columns:
          </Typography>
          <Box component="ul" sx={{ pl: 3 }}>
            <li>Name</li>
            <li>Email</li>
            <li>Mobile</li>
            <li>Username</li>
            <li>Password</li>
            <li>Role</li>
            <li>Country</li>
            <li>State</li>
            <li>City</li>
            <li>Area</li>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Link href="#" download="user-import-template.xlsx" sx={{ color: '#007bff', fontWeight: 'medium' }}>
            Download Template
          </Link>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Button
            variant="outlined"
            onClick={handleChooseFileClick}
            startIcon={<CloudUploadIcon />}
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
          <Typography variant="body2" sx={{ minWidth: '150px' }}>
            {selectedFile ? selectedFile.name : 'No File selected'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpload}
            disabled={!selectedFile}
          >
            Upload
          </Button>
          <Button variant="outlined" color="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        </Box>

        {uploadResults.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Alert severity="success">
              {uploadResults[0].message}
            </Alert>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default BulkImportUsersPage;

