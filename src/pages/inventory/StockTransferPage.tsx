import { useState } from 'react';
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
import { SwapHoriz } from '@mui/icons-material';

const StockTransferPage = () => {
  const [formData, setFormData] = useState({
    sku: '',
    quantity: '',
    fromLocation: '',
    toLocation: '',
    transferDate: new Date().toISOString().split('T')[0],
    reason: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({
        sku: '',
        quantity: '',
        fromLocation: '',
        toLocation: '',
        transferDate: new Date().toISOString().split('T')[0],
        reason: '',
      });
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <Box sx={{ width: '100%' }}>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          {success && (
            <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
              Stock transferred successfully!
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="SKU"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="From Location"
                  select
                  value={formData.fromLocation}
                  onChange={(e) => setFormData({ ...formData, fromLocation: e.target.value })}
                  required
                >
                  <MenuItem value="warehouse1">Warehouse 1</MenuItem>
                  <MenuItem value="warehouse2">Warehouse 2</MenuItem>
                  <MenuItem value="store1">Store 1</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="To Location"
                  select
                  value={formData.toLocation}
                  onChange={(e) => setFormData({ ...formData, toLocation: e.target.value })}
                  required
                >
                  <MenuItem value="warehouse1">Warehouse 1</MenuItem>
                  <MenuItem value="warehouse2">Warehouse 2</MenuItem>
                  <MenuItem value="store1">Store 1</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Transfer Date"
                  type="date"
                  value={formData.transferDate}
                  onChange={(e) => setFormData({ ...formData, transferDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Reason for Transfer"
                  multiline
                  rows={3}
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SwapHoriz />}
                  disabled={loading}
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                  }}
                >
                  {loading ? 'Transferring...' : 'Transfer Stock'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default StockTransferPage;

