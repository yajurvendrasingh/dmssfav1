import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  Alert,
  Link,
} from '@mui/material';
import { Adjust, CloudUpload, Download } from '@mui/icons-material';

const StockAdjustmentPage = () => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    channelName: '',
    reason: '',
    remarks: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date) {
      setError('Please select a date');
      return;
    }
    if (!formData.channelName) {
      setError('Please select a channel name');
      return;
    }
    if (!formData.reason) {
      setError('Please select a reason');
      return;
    }
    if (!formData.remarks.trim()) {
      setError('Please enter remarks');
      return;
    }

    setLoading(true);
    setError('');
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({
        date: new Date().toISOString().split('T')[0],
        channelName: '',
        reason: '',
        remarks: '',
      });
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const channelNames = [
    'Channel 1',
    'Channel 2',
    'Channel 3',
    'Channel 4',
  ];

  const reasons = [
    'Physical Stock Audit',
    'Damage',
    'Expiry',
    'Shortage',
    'Theft',
    'Other',
  ];

  return (
    <Box sx={{ width: '100%' }}>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          {success && (
            <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
              Stock adjustment submitted successfully!
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="date"
                  name="date"
                  label="Date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="channelName"
                  name="channelName"
                  label="Channel Name"
                  select
                  required
                  value={formData.channelName}
                  onChange={handleChange}
                >
                  {channelNames.map((channel) => (
                    <MenuItem key={channel} value={channel}>
                      {channel}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="reason"
                  name="reason"
                  label="Reason"
                  select
                  required
                  value={formData.reason}
                  onChange={handleChange}
                >
                  {reasons.map((reason) => (
                    <MenuItem key={reason} value={reason}>
                      {reason}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="remarks"
                  name="remarks"
                  label="Remarks"
                  multiline
                  rows={4}
                  required
                  value={formData.remarks}
                  onChange={handleChange}
                  placeholder="Enter remarks about the stock adjustment"
                />
              </Grid>
            </Grid>

            {/* File Upload Section */}
            <Box sx={{ mb: 4, p: 3, bgcolor: 'background.default', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                File Upload
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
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
              <Button
                variant="outlined"
                startIcon={<Download />}
                component={Link}
                href="#"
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
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setFormData({
                    date: new Date().toISOString().split('T')[0],
                    channelName: '',
                    reason: '',
                    remarks: '',
                  });
                  setSelectedFile(null);
                  setError('');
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
              <Button
                type="submit"
                variant="contained"
                startIcon={<Adjust />}
                disabled={loading}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                }}
              >
                {loading ? 'Submitting...' : 'Submit Adjustment'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default StockAdjustmentPage;
