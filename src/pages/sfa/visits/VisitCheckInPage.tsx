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
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { LocationOn, CheckCircle, Cancel, PhotoCamera, Note } from '@mui/icons-material';

const validationSchema = yup.object({
  visitPurpose: yup.string().required('Visit purpose is required'),
  geoExceptionReason: yup.string().when('isGeoException', {
    is: true,
    then: (schema) => schema.required('Geo exception reason is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

interface VisitCheckInPageProps {
  visitId?: string;
  retailerId?: string;
  retailerName?: string;
  onCheckInComplete?: () => void;
}

const VisitCheckInPage = ({ visitId: _propVisitId, retailerId: _propRetailerId, retailerName, onCheckInComplete }: VisitCheckInPageProps) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [gpsCoordinates, setGpsCoordinates] = useState<{ lat: number | null; lng: number | null }>({ lat: null, lng: null });
  const [isGeoException, setIsGeoException] = useState(false);
  const [geoExceptionDialogOpen, setGeoExceptionDialogOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  // Mock retailer location for geo-fence validation
  const retailerLocation = { lat: 28.6139, lng: 77.2090 }; // Example: Delhi coordinates
  const geoFenceRadius = 100; // 100 meters

  useEffect(() => {
    // Get GPS coordinates
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsCoordinates({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          
          // Check if within geo-fence
          if (gpsCoordinates.lat && gpsCoordinates.lng) {
            const distance = calculateDistance(
              gpsCoordinates.lat,
              gpsCoordinates.lng,
              retailerLocation.lat,
              retailerLocation.lng
            );
            
            if (distance > geoFenceRadius) {
              setIsGeoException(true);
              setGeoExceptionDialogOpen(true);
            }
          }
        },
        (err) => {
          console.error('Error getting location:', err);
          setError('Unable to get GPS coordinates. Please enable location services.');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  }, []);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lng2 - lng1) * Math.PI) / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  };

  const visitPurposes = [
    { value: 'Sales Call', label: 'Sales Call' },
    { value: 'Follow-up', label: 'Follow-up' },
    { value: 'Product Demo', label: 'Product Demo' },
    { value: 'Collection', label: 'Collection' },
    { value: 'Complaint Resolution', label: 'Complaint Resolution' },
    { value: 'Other', label: 'Other' },
  ];

  const formik = useFormik({
    initialValues: {
      visitPurpose: '',
      geoExceptionReason: '',
    },
    validationSchema,
    onSubmit: async (_values) => {
      setError('');
      setLoading(true);

      try {
        // TODO: Replace with actual API call
        // const checkInData = {
        //   visitId: _propVisitId || params.visitId,
        //   retailerId: _propRetailerId || params.retailerId,
        //   checkInTime: new Date().toISOString(),
        //   gpsCoordinates: {
        //     latitude: gpsCoordinates.lat,
        //     longitude: gpsCoordinates.lng,
        //   },
        //   visitPurpose: values.visitPurpose,
        //   isGeoException,
        //   geoExceptionReason: isGeoException ? values.geoExceptionReason : null,
        //   notes,
        //   photos: photos.map((photo) => ({
        //     name: photo.name,
        //     size: photo.size,
        //     type: photo.type,
        //     // In real implementation, upload photo and get URL
        //   })),
        //   // organizationId will be added by API interceptor
        // };
        // await api.post('/sfa/visits/check-in', checkInData);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setLoading(false);
        if (onCheckInComplete) {
          onCheckInComplete();
        } else {
          navigate('/sfa/visits/execution');
        }
      } catch (err) {
        setLoading(false);
        setError(err instanceof Error ? err.message : 'Failed to check in');
      }
    },
  });

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newPhotos = Array.from(event.target.files);
      setPhotos([...photos, ...newPhotos]);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Check In - {retailerName || 'Visit'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Record visit check-in with GPS location
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {isGeoException && (
        <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2 }}>
          You are outside the geo-fence area. Please provide a reason for the exception.
        </Alert>
      )}

      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          mb: 1.5,
          backgroundColor: '#ffffff',
          boxShadow: '0 0.25rem 0.375rem -0.0625rem rgba(0, 0, 0, 0.1), 0 0.125rem 0.25rem -0.0625rem rgba(0, 0, 0, 0.06)',
        }}
      >
        <CardContent sx={{ p: 2.5 }}>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <LocationOn sx={{ color: gpsCoordinates.lat ? '#2dce89' : '#8392ab' }} />
                <Typography variant="body2" sx={{ color: '#8392ab' }}>
                  GPS Coordinates:
                </Typography>
                {gpsCoordinates.lat && gpsCoordinates.lng ? (
                  <Chip
                    label={`${gpsCoordinates.lat.toFixed(6)}, ${gpsCoordinates.lng.toFixed(6)}`}
                    size="small"
                    color="success"
                  />
                ) : (
                  <Chip label="Getting location..." size="small" />
                )}
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Visit Purpose"
                name="visitPurpose"
                value={formik.values.visitPurpose}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.visitPurpose && Boolean(formik.errors.visitPurpose)}
                helperText={formik.touched.visitPurpose && formik.errors.visitPurpose}
                required
                size="small"
              >
                <MenuItem value="">Select Purpose</MenuItem>
                {visitPurposes.map((purpose) => (
                  <MenuItem key={purpose.value} value={purpose.value}>
                    {purpose.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Check-in Time"
                value={new Date().toLocaleString()}
                size="small"
                disabled
                InputProps={{
                  startAdornment: <CheckCircle sx={{ mr: 1, color: '#2dce89' }} />,
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                size="small"
                multiline
                rows={3}
                placeholder="Add notes about this visit"
                InputProps={{
                  startAdornment: <Note sx={{ mr: 1, color: '#8392ab', position: 'absolute', top: 8, left: 8 }} />,
                }}
                sx={{
                  '& .MuiInputBase-root': {
                    pl: 4,
                  },
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCamera />}
                  size="small"
                  sx={{ textTransform: 'none' }}
                >
                  Add Photo
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                  />
                </Button>
                {photos.length > 0 && (
                  <Typography variant="body2" sx={{ color: '#8392ab' }}>
                    {photos.length} photo(s) selected
                  </Typography>
                )}
              </Box>
            </Grid>
          </Grid>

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
              onClick={() => formik.handleSubmit()}
              variant="contained"
              startIcon={<CheckCircle />}
              disabled={loading || !gpsCoordinates.lat}
              sx={{
                bgcolor: '#5e72e4',
                '&:hover': { bgcolor: '#4c63d2' },
                textTransform: 'none',
              }}
            >
              {loading ? 'Checking In...' : 'Check In'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Geo Exception Dialog */}
      <Dialog open={geoExceptionDialogOpen} onClose={() => {}} maxWidth="sm" fullWidth>
        <DialogTitle>Geo-Fence Exception</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            You are outside the expected location. Please provide a reason for this exception.
          </Alert>
          <TextField
            fullWidth
            label="Exception Reason"
            name="geoExceptionReason"
            value={formik.values.geoExceptionReason}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.geoExceptionReason && Boolean(formik.errors.geoExceptionReason)}
            helperText={formik.touched.geoExceptionReason && formik.errors.geoExceptionReason}
            required
            multiline
            rows={3}
            size="small"
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setGeoExceptionDialogOpen(false);
              setIsGeoException(false);
            }}
            sx={{ textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (formik.values.geoExceptionReason) {
                setGeoExceptionDialogOpen(false);
              }
            }}
            variant="contained"
            disabled={!formik.values.geoExceptionReason}
            sx={{
              bgcolor: '#5e72e4',
              '&:hover': { bgcolor: '#4c63d2' },
              textTransform: 'none',
            }}
          >
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VisitCheckInPage;

