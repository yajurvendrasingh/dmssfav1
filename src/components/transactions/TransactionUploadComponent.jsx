import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Chip,
  Alert,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';

const TransactionUploadComponent = ({ pageTitle, noCard = false }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadResults, setUploadResults] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadResults([]);
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current.click();
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert('Please select a file first.');
      return;
    }
    console.log('Uploading file:', selectedFile.name);
    setUploadResults([
      { fileName: selectedFile.name, status: 'Success', message: 'Uploaded successfully.' },
    ]);
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadResults([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
    console.log('Upload cancelled.');
  };

  const content = (
    <>
      {/* File Upload Section */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          mb: noCard ? 3 : 4,
          gap: noCard ? 2 : 3,
        }}
      >
            {/* Left Group: File Input */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 300 }}>
              <Button
                variant="contained"
                onClick={handleChooseFileClick}
                startIcon={<CloudUploadIcon />}
                size={noCard ? 'small' : 'medium'}
                sx={{
                  px: noCard ? 2.5 : 3,
                  py: noCard ? 0.75 : 1.5,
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
                startIcon={<DownloadIcon />}
                component={Link}
                href="#"
                size={noCard ? 'small' : 'medium'}
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  px: noCard ? 2 : 3,
                  py: noCard ? 0.75 : 1,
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
                startIcon={<DownloadIcon />}
                component={Link}
                href="#"
                size={noCard ? 'small' : 'medium'}
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  px: noCard ? 2 : 3,
                  py: noCard ? 0.75 : 1,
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
              size={noCard ? 'small' : 'large'}
              sx={{
                px: noCard ? 2.5 : 4,
                py: noCard ? 0.75 : 1.5,
                fontWeight: 600,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpload}
              size={noCard ? 'small' : 'large'}
              disabled={!selectedFile}
              sx={{
                px: noCard ? 2.5 : 4,
                py: noCard ? 0.75 : 1.5,
                fontWeight: 600,
              }}
            >
              Upload
            </Button>
          </Box>
    </>
  );

  if (noCard) {
    return (
      <Box>
        {content}
        {/* Upload Results */}
        {uploadResults.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Upload Results
              </Typography>
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      File Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      Status
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      Message
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {uploadResults.map((row, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        '&:nth-of-type(even)': { bgcolor: 'background.default' },
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {row.fileName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={row.status === 'Success' ? 'success' : 'error'}
                          icon={row.status === 'Success' ? <CheckCircleIcon /> : <ErrorIcon />}
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {row.message}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box>
      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          {content}
        </CardContent>
      </Card>

      {/* Upload Results */}
      {uploadResults.length > 0 && (
        <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, mt: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <CheckCircleIcon sx={{ color: 'success.main', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Upload Results
              </Typography>
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      File Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      Status
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, bgcolor: 'background.default' }}>
                      Message
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {uploadResults.map((row, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        '&:nth-of-type(even)': { bgcolor: 'background.default' },
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {row.fileName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={row.status === 'Success' ? 'success' : 'error'}
                          icon={row.status === 'Success' ? <CheckCircleIcon /> : <ErrorIcon />}
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {row.message}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default TransactionUploadComponent;
