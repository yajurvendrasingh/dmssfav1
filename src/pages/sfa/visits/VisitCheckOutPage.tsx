import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as yup from 'yup';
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
} from '@mui/material';
import { CheckCircle, Cancel, LocationOn } from '@mui/icons-material';

const validationSchema = yup.object({
  visitOutcome: yup.string().required('Visit outcome is required'),
  nextAction: yup.string().required('Next action is required'),
});

interface VisitCheckOutPageProps {
  visitId?: string;
  retailerName?: string;
  onCheckOutComplete?: () => void;
}

const VisitCheckOutPage = ({ visitId: _propVisitId, retailerName, onCheckOutComplete }: VisitCheckOutPageProps) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [gpsCoordinates, setGpsCoordinates] = useState<{ lat: number | null; lng: number | null }>({ lat: null, lng: null });

  const visitOutcomes = [
    { value: 'Successful', label: 'Successful' },
    { value: 'Partially Successful', label: 'Partially Successful' },
    { value: 'Unsuccessful', label: 'Unsuccessful' },
    { value: 'Rescheduled', label: 'Rescheduled' },
  ];

  const nextActions = [
    { value: 'Follow-up Call', label: 'Follow-up Call' },
    { value: 'Follow-up Meeting', label: 'Follow-up Meeting' },
    { value: 'Send Quotation', label: 'Send Quotation' },
    { value: 'Product Demo', label: 'Product Demo' },
    { value: 'No Action Required', label: 'No Action Required' },
  ];

  useEffect(() => {
    // Get GPS coordinates on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsCoordinates({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          console.error('Error getting location:', err);
        }
      );
    }
  });

  const formik = useFormik({
    initialValues: {
      visitOutcome: '',
      nextAction: '',
      remarks: '',
    },
    validationSchema,
    onSubmit: async (_values) => {
      setError('');
      setLoading(true);

      try {
        // TODO: Replace with actual API call
        // const checkOutData = {
        //   visitId: _propVisitId || params.visitId,
        //   checkOutTime: new Date().toISOString(),
        //   gpsCoordinates: {
        //     latitude: gpsCoordinates.lat,
        //     longitude: gpsCoordinates.lng,
        //   },
        //   visitOutcome: values.visitOutcome,
        //   nextAction: values.nextAction,
        //   remarks: values.remarks,
        //   visitCompleted: true,
        //   // organizationId will be added by API interceptor
        // };
        // await api.post('/sfa/visits/check-out', checkOutData);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setLoading(false);
        if (onCheckOutComplete) {
          onCheckOutComplete();
        } else {
          navigate('/sfa/visits/execution');
        }
      } catch (err) {
        setLoading(false);
        setError(err instanceof Error ? err.message : 'Failed to check out');
      }
    },
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#344767' }}>
        Check Out - {retailerName || 'Visit'}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Card
        sx={{
          borderRadius: 1,
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1)',
        }}
      >
        <CardContent>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <LocationOn sx={{ color: gpsCoordinates.lat ? '#2dce89' : '#8392ab' }} />
                  <Typography variant="body2" sx={{ color: '#8392ab' }}>
                    Check-out Location:
                  </Typography>
                  {gpsCoordinates.lat && gpsCoordinates.lng ? (
                    <Typography variant="body2" sx={{ color: '#344767', fontWeight: 500 }}>
                      {gpsCoordinates.lat.toFixed(6)}, {gpsCoordinates.lng.toFixed(6)}
                    </Typography>
                  ) : (
                    <Typography variant="body2" sx={{ color: '#8392ab' }}>
                      Getting location...
                    </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Check-out Time"
                  value={new Date().toLocaleString()}
                  size="small"
                  disabled
                  InputProps={{
                    startAdornment: <CheckCircle sx={{ mr: 1, color: '#2dce89' }} />,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Visit Outcome"
                  name="visitOutcome"
                  value={formik.values.visitOutcome}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.visitOutcome && Boolean(formik.errors.visitOutcome)}
                  helperText={formik.touched.visitOutcome && formik.errors.visitOutcome}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Outcome</MenuItem>
                  {visitOutcomes.map((outcome) => (
                    <MenuItem key={outcome.value} value={outcome.value}>
                      {outcome.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Next Action"
                  name="nextAction"
                  value={formik.values.nextAction}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.nextAction && Boolean(formik.errors.nextAction)}
                  helperText={formik.touched.nextAction && formik.errors.nextAction}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Next Action</MenuItem>
                  {nextActions.map((action) => (
                    <MenuItem key={action.value} value={action.value}>
                      {action.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Remarks"
                  name="remarks"
                  value={formik.values.remarks}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.remarks && Boolean(formik.errors.remarks)}
                  helperText={formik.touched.remarks && formik.errors.remarks}
                  size="small"
                  multiline
                  rows={4}
                  placeholder="Enter visit remarks"
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={() => navigate('/sfa/visits/execution')}
                    disabled={loading}
                    sx={{ textTransform: 'none' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<CheckCircle />}
                    disabled={loading}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    {loading ? 'Checking Out...' : 'Check Out'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default VisitCheckOutPage;

