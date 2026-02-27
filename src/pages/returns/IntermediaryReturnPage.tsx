import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid,
  TextField,
  Button,
  MenuItem,
  Alert,
} from '@mui/material';
import TransactionUploadComponent from '../../components/transactions/TransactionUploadComponent';

const IntermediaryReturnPage = () => {
  const [entryType, setEntryType] = useState('form');
  const [formData, setFormData] = useState({
    serialNumbers: '',
    returnDate: new Date().toISOString().split('T')[0],
    reason: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (entryType === 'form') {
      if (!formData.serialNumbers.trim()) {
        setError('Please enter serial numbers to be returned');
        return;
      }
      if (!formData.reason) {
        setError('Please provide a reason for return');
        return;
      }
    }

    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setError('');
      setFormData({
        serialNumbers: '',
        returnDate: new Date().toISOString().split('T')[0],
        reason: '',
      });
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
      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ mb: 1, fontWeight: 600, fontSize: '0.875rem', color: '#344767' }}>
                    Entry Type
                  </FormLabel>
                  <RadioGroup
                    row
                    value={entryType}
                    onChange={(e) => {
                      setEntryType(e.target.value);
                      setError('');
                    }}
                  >
                    <FormControlLabel value="form" control={<Radio size="small" />} label="Form Entry" />
                    <FormControlLabel value="upload" control={<Radio size="small" />} label="Bulk Upload" />
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>

            {entryType === 'form' ? (
              <>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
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
                      size="small"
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
                      size="small"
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

                <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setFormData({
                        serialNumbers: '',
                        returnDate: new Date().toISOString().split('T')[0],
                        reason: '',
                      });
                      setError('');
                    }}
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
                    {loading ? 'Submitting...' : 'Submit Return'}
                  </Button>
                </Box>
              </>
            ) : (
              <TransactionUploadComponent pageTitle="Intermediary Return" noCard={true} />
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default IntermediaryReturnPage;
