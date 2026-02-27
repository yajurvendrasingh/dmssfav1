import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
  Alert,
} from '@mui/material';

const IntermediaryReturnFormPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    serialNumbers: '',
    returnDate: new Date().toISOString().split('T')[0],
    reason: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.serialNumbers.trim()) {
      setError('Please enter serial numbers to be returned');
      return;
    }
    if (!formData.reason) {
      setError('Please provide a reason for return');
      return;
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      navigate('/returns/intermediary');
    }, 1000);
  };

  const returnReasons = [
    'Damaged Goods',
    'Wrong Product',
    'Expired Product',
    'Quality Issue',
    'Customer Request',
    'Other',
  ];

  return (
    <Box>
      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="serialNumbers"
                  name="serialNumbers"
                  label="Serial Numbers to be Returned"
                  multiline
                  rows={6}
                  required
                  value={formData.serialNumbers}
                  onChange={(e) => setFormData({ ...formData, serialNumbers: e.target.value })}
                  placeholder="Enter serial numbers separated by comma or new line. Example:&#10;SN001, SN002, SN003&#10;or&#10;SN001&#10;SN002&#10;SN003"
                  helperText="Enter serial numbers separated by comma or new line"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="returnDate"
                  name="returnDate"
                  label="Return Date"
                  type="date"
                  required
                  value={formData.returnDate}
                  onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="reason"
                  name="reason"
                  label="Reason for Return"
                  select
                  required
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                >
                  {returnReasons.map((reason) => (
                    <MenuItem key={reason} value={reason}>
                      {reason}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/returns/intermediary')}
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
                disabled={loading}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                }}
              >
                {loading ? 'Submitting...' : 'Submit Return'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default IntermediaryReturnFormPage;

