import { useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Typography,
  TextField,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import StandardCard from '../../../components/common/StandardCard';
import StandardButton from '../../../components/common/StandardButton';
import StandardAlert from '../../../components/common/StandardAlert';

const validationSchema = yup.object({
  passwordExpiryDays: yup.number().min(1, 'Must be at least 1').required('Required'),
  failedPasswordCountForLocking: yup.number().min(1, 'Must be at least 1').required('Required'),
  minSerialLength: yup.number().min(1, 'Must be at least 1').required('Required'),
  maxSerialLength: yup.number().min(1, 'Must be at least 1').required('Required'),
  minBatchLength: yup.number().min(1, 'Must be at least 1').required('Required'),
  maxBatchLength: yup.number().min(1, 'Must be at least 1').required('Required'),
  channelApprovalLevel: yup.string().required('Required'),
  retailerApproval: yup.string().required('Required'),
  secondarySaleReturnParentCheck: yup.string().required('Required'),
  secondarySaleReturnApproval: yup.string().required('Required'),
  intermediarySaleReturnApproval: yup.string().required('Required'),
  dateFormat: yup.string().required('Required'),
  beatPlanAutoApprove: yup.string().required('Required'),
  physicalStockAutoStockAdjustment: yup.string().required('Required'),
  backDateExpense: yup.string().required('Required'),
  noOfTopSaleschannelForDashboard: yup.number().min(1, 'Must be at least 1').required('Required'),
  noOfTopRetailerForDashboard: yup.number().min(1, 'Must be at least 1').required('Required'),
  noOfTopSalesmanForDashboard: yup.number().min(1, 'Must be at least 1').required('Required'),
  selfieCaptureOnAttendance: yup.string().required('Required'),
  geoFencingApplicable: yup.string().required('Required'),
  geoFencingRadius: yup.number().min(1, 'Must be at least 1').required('Required'),
});

const ApplicationConfigPage = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const formik = useFormik({
    initialValues: {
      passwordExpiryDays: 90,
      failedPasswordCountForLocking: 5,
      minSerialLength: 1,
      maxSerialLength: 50,
      minBatchLength: 1,
      maxBatchLength: 50,
      channelApprovalLevel: 'Single',
      retailerApproval: 'Yes',
      secondarySaleReturnParentCheck: 'Yes',
      secondarySaleReturnApproval: 'Yes',
      intermediarySaleReturnApproval: 'Yes',
      dateFormat: 'DD/MM/YYYY',
      beatPlanAutoApprove: 'No',
      physicalStockAutoStockAdjustment: 'No',
      backDateExpense: 'Yes',
      noOfTopSaleschannelForDashboard: 10,
      noOfTopRetailerForDashboard: 10,
      noOfTopSalesmanForDashboard: 10,
      selfieCaptureOnAttendance: 'Yes',
      geoFencingApplicable: 'Yes',
      geoFencingRadius: 100,
    },
    validationSchema,
    onSubmit: async (values) => {
      setError('');
      setSuccess(false);
      try {
        // TODO: Replace with actual API call
        // await api.put('/settings/application/config', values);
        console.log('Saving application configuration:', values);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to save configuration');
      }
    },
  });

  return (
    <Box>
      {error && (
        <StandardAlert severity="error" onClose={() => setError('')}>
          {error}
        </StandardAlert>
      )}

      {success && (
        <StandardAlert severity="success">
          Application configuration saved successfully!
        </StandardAlert>
      )}

      <StandardCard>
        <form onSubmit={formik.handleSubmit}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#344767' }}>
            Application Configuration
          </Typography>

          {/* Security Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            Security Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Password Expiry Days"
                name="passwordExpiryDays"
                value={formik.values.passwordExpiryDays}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.passwordExpiryDays && Boolean(formik.errors.passwordExpiryDays)}
                helperText={formik.touched.passwordExpiryDays && formik.errors.passwordExpiryDays}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Failed Password Count for Locking"
                name="failedPasswordCountForLocking"
                value={formik.values.failedPasswordCountForLocking}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.failedPasswordCountForLocking && Boolean(formik.errors.failedPasswordCountForLocking)}
                helperText={formik.touched.failedPasswordCountForLocking && formik.errors.failedPasswordCountForLocking}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
          </Grid>

          {/* Serial & Batch Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            Serial & Batch Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Min Serial Length"
                name="minSerialLength"
                value={formik.values.minSerialLength}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.minSerialLength && Boolean(formik.errors.minSerialLength)}
                helperText={formik.touched.minSerialLength && formik.errors.minSerialLength}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Max Serial Length"
                name="maxSerialLength"
                value={formik.values.maxSerialLength}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.maxSerialLength && Boolean(formik.errors.maxSerialLength)}
                helperText={formik.touched.maxSerialLength && formik.errors.maxSerialLength}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Min Batch Length"
                name="minBatchLength"
                value={formik.values.minBatchLength}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.minBatchLength && Boolean(formik.errors.minBatchLength)}
                helperText={formik.touched.minBatchLength && formik.errors.minBatchLength}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Max Batch Length"
                name="maxBatchLength"
                value={formik.values.maxBatchLength}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.maxBatchLength && Boolean(formik.errors.maxBatchLength)}
                helperText={formik.touched.maxBatchLength && formik.errors.maxBatchLength}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
          </Grid>

          {/* Approval Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            Approval Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Channel Approval Level</InputLabel>
                <Select
                  name="channelApprovalLevel"
                  value={formik.values.channelApprovalLevel}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Channel Approval Level"
                  error={formik.touched.channelApprovalLevel && Boolean(formik.errors.channelApprovalLevel)}
                >
                  <MenuItem value="Single">Single</MenuItem>
                  <MenuItem value="Multiple">Multiple</MenuItem>
                  <MenuItem value="None">None</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Retailer Approval</InputLabel>
                <Select
                  name="retailerApproval"
                  value={formik.values.retailerApproval}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Retailer Approval"
                  error={formik.touched.retailerApproval && Boolean(formik.errors.retailerApproval)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Secondary Sale Return Parent Check</InputLabel>
                <Select
                  name="secondarySaleReturnParentCheck"
                  value={formik.values.secondarySaleReturnParentCheck}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Secondary Sale Return Parent Check"
                  error={formik.touched.secondarySaleReturnParentCheck && Boolean(formik.errors.secondarySaleReturnParentCheck)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Secondary Sale Return Approval</InputLabel>
                <Select
                  name="secondarySaleReturnApproval"
                  value={formik.values.secondarySaleReturnApproval}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Secondary Sale Return Approval"
                  error={formik.touched.secondarySaleReturnApproval && Boolean(formik.errors.secondarySaleReturnApproval)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Intermediary Sale Return Approval</InputLabel>
                <Select
                  name="intermediarySaleReturnApproval"
                  value={formik.values.intermediarySaleReturnApproval}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Intermediary Sale Return Approval"
                  error={formik.touched.intermediarySaleReturnApproval && Boolean(formik.errors.intermediarySaleReturnApproval)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* General Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            General Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Date Format</InputLabel>
                <Select
                  name="dateFormat"
                  value={formik.values.dateFormat}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Date Format"
                  error={formik.touched.dateFormat && Boolean(formik.errors.dateFormat)}
                >
                  <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                  <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                  <MenuItem value="YYYY/MM/DD">YYYY/MM/DD</MenuItem>
                  <MenuItem value="DD-MM-YYYY">DD-MM-YYYY</MenuItem>
                  <MenuItem value="MM-DD-YYYY">MM-DD-YYYY</MenuItem>
                  <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Beat Plan Auto Approve</InputLabel>
                <Select
                  name="beatPlanAutoApprove"
                  value={formik.values.beatPlanAutoApprove}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Beat Plan Auto Approve"
                  error={formik.touched.beatPlanAutoApprove && Boolean(formik.errors.beatPlanAutoApprove)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Physical Stock Auto Stock Adjustment</InputLabel>
                <Select
                  name="physicalStockAutoStockAdjustment"
                  value={formik.values.physicalStockAutoStockAdjustment}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Physical Stock Auto Stock Adjustment"
                  error={formik.touched.physicalStockAutoStockAdjustment && Boolean(formik.errors.physicalStockAutoStockAdjustment)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Back Date Expense</InputLabel>
                <Select
                  name="backDateExpense"
                  value={formik.values.backDateExpense}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Back Date Expense"
                  error={formik.touched.backDateExpense && Boolean(formik.errors.backDateExpense)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Dashboard Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            Dashboard Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="No of Top Saleschannel for Dashboard"
                name="noOfTopSaleschannelForDashboard"
                value={formik.values.noOfTopSaleschannelForDashboard}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.noOfTopSaleschannelForDashboard && Boolean(formik.errors.noOfTopSaleschannelForDashboard)}
                helperText={formik.touched.noOfTopSaleschannelForDashboard && formik.errors.noOfTopSaleschannelForDashboard}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="No of Top Retailer for Dashboard"
                name="noOfTopRetailerForDashboard"
                value={formik.values.noOfTopRetailerForDashboard}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.noOfTopRetailerForDashboard && Boolean(formik.errors.noOfTopRetailerForDashboard)}
                helperText={formik.touched.noOfTopRetailerForDashboard && formik.errors.noOfTopRetailerForDashboard}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="No of Top Salesman for Dashboard"
                name="noOfTopSalesmanForDashboard"
                value={formik.values.noOfTopSalesmanForDashboard}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.noOfTopSalesmanForDashboard && Boolean(formik.errors.noOfTopSalesmanForDashboard)}
                helperText={formik.touched.noOfTopSalesmanForDashboard && formik.errors.noOfTopSalesmanForDashboard}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
          </Grid>

          {/* Mobile/Attendance Settings */}
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#344767', mt: 3 }}>
            Mobile & Attendance Settings
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Selfie Capture on Attendance</InputLabel>
                <Select
                  name="selfieCaptureOnAttendance"
                  value={formik.values.selfieCaptureOnAttendance}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Selfie Capture on Attendance"
                  error={formik.touched.selfieCaptureOnAttendance && Boolean(formik.errors.selfieCaptureOnAttendance)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small" required>
                <InputLabel>Geo Fencing Applicable</InputLabel>
                <Select
                  name="geoFencingApplicable"
                  value={formik.values.geoFencingApplicable}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Geo Fencing Applicable"
                  error={formik.touched.geoFencingApplicable && Boolean(formik.errors.geoFencingApplicable)}
                >
                  <MenuItem value="Yes">Yes</MenuItem>
                  <MenuItem value="No">No</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Geo Fencing Radius"
                name="geoFencingRadius"
                value={formik.values.geoFencingRadius}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.geoFencingRadius && Boolean(formik.errors.geoFencingRadius)}
                helperText={formik.touched.geoFencingRadius && formik.errors.geoFencingRadius}
                required
                size="small"
                inputProps={{ min: 1 }}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
            <StandardButton
              buttonVariant="outline"
              onClick={() => formik.resetForm()}
              type="button"
            >
              Reset
            </StandardButton>
            <StandardButton
              buttonVariant="primary"
              type="submit"
              startIcon={<Save />}
            >
              Save Configuration
            </StandardButton>
          </Box>
        </form>
      </StandardCard>
    </Box>
  );
};

export default ApplicationConfigPage;
