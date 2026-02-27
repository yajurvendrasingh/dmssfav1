import { useState } from 'react';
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
import { Save, Cancel } from '@mui/icons-material';

const validationSchema = yup.object({
  type: yup.string().required('Activity type is required'),
  subject: yup.string().required('Subject is required'),
  relatedTo: yup.string().required('Related to is required'),
  dueDate: yup.string().required('Due date is required'),
  dueTime: yup.string().required('Due time is required'),
  priority: yup.string().required('Priority is required'),
  description: yup.string(),
  closureRemarks: yup.string().when('status', {
    is: 'Completed',
    then: (schema) => schema.required('Closure remarks are required when activity is completed'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

const CreateActivityPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock data - will be replaced with DMS API calls
  const retailers = [
    { id: '1', name: 'ABC Retail Store', code: 'RTL-001' },
    { id: '2', name: 'XYZ Trading', code: 'RTL-002' },
  ];

  const activityTypes = [
    { value: 'Call', label: 'Call' },
    { value: 'Meeting', label: 'Meeting' },
    { value: 'Demo', label: 'Demo' },
    { value: 'Reminder', label: 'Reminder' },
    { value: 'Visit Follow-up', label: 'Visit Follow-up' },
  ];

  const priorities = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
    { value: 'Urgent', label: 'Urgent' },
  ];

  const formik = useFormik({
    initialValues: {
      type: '',
      subject: '',
      relatedTo: '',
      dueDate: '',
      dueTime: '',
      priority: 'Medium',
      description: '',
      closureRemarks: '',
      status: 'Pending',
    },
    validationSchema,
    onSubmit: async (_values) => {
      setError('');
      setSuccess(false);
      setLoading(true);

      try {
        // TODO: Replace with actual API call to SFA backend
        // const activityData = {
        //   ...values,
        //   createdAt: new Date().toISOString(),
        //   // organizationId will be added by API interceptor
        // };
        // await api.post('/sfa/activities', activityData);
        // TODO: Schedule reminder notification based on dueDate and dueTime
        // TODO: Track SLA if overdue

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // TODO: Schedule reminder notification based on dueDate and dueTime
        // TODO: Track SLA if overdue

        setLoading(false);
        setSuccess(true);
        
        // Redirect after 2 seconds
        setTimeout(() => {
          navigate('/sfa/follow-ups/my-activities');
        }, 2000);
      } catch (err) {
        setLoading(false);
        setError(err instanceof Error ? err.message : 'Failed to create activity');
      }
    },
  });

  return (
    <Box>
      <Box sx={{ mb: 2, pt: 1 }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', fontSize: '1.25rem' }}>
          Create Activity
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Schedule a follow-up activity
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 1.5, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 1.5, borderRadius: 2 }}>
          Activity created successfully! Redirecting...
        </Alert>
      )}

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
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Activity Type"
                  name="type"
                  value={formik.values.type}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.type && Boolean(formik.errors.type)}
                  helperText={formik.touched.type && formik.errors.type}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Activity Type</MenuItem>
                  {activityTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Priority"
                  name="priority"
                  value={formik.values.priority}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.priority && Boolean(formik.errors.priority)}
                  helperText={formik.touched.priority && formik.errors.priority}
                  required
                  size="small"
                >
                  {priorities.map((priority) => (
                    <MenuItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formik.values.subject}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.subject && Boolean(formik.errors.subject)}
                  helperText={formik.touched.subject && formik.errors.subject}
                  required
                  size="small"
                  placeholder="Enter activity subject"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Related To (Retailer/Customer)"
                  name="relatedTo"
                  value={formik.values.relatedTo}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.relatedTo && Boolean(formik.errors.relatedTo)}
                  helperText={formik.touched.relatedTo && formik.errors.relatedTo}
                  required
                  size="small"
                >
                  <MenuItem value="">Select Retailer/Customer</MenuItem>
                  {retailers.map((retailer) => (
                    <MenuItem key={retailer.id} value={retailer.id}>
                      {retailer.name} ({retailer.code})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="Due Date"
                  name="dueDate"
                  value={formik.values.dueDate}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.dueDate && Boolean(formik.errors.dueDate)}
                  helperText={formik.touched.dueDate && formik.errors.dueDate}
                  required
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  type="time"
                  label="Due Time"
                  name="dueTime"
                  value={formik.values.dueTime}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.dueTime && Boolean(formik.errors.dueTime)}
                  helperText={formik.touched.dueTime && formik.errors.dueTime}
                  required
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.description && Boolean(formik.errors.description)}
                  helperText={formik.touched.description && formik.errors.description}
                  size="small"
                  multiline
                  rows={4}
                  placeholder="Enter activity description"
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={() => navigate('/sfa/follow-ups/my-activities')}
                    disabled={loading}
                    sx={{ textTransform: 'none' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Save />}
                    disabled={loading}
                    sx={{
                      bgcolor: '#5e72e4',
                      '&:hover': { bgcolor: '#4c63d2' },
                      textTransform: 'none',
                    }}
                  >
                    {loading ? 'Creating...' : 'Create Activity'}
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

export default CreateActivityPage;

