import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  MenuItem,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import DataTable from '../../components/common/DataTable';
import { StockMovement } from '../../types';

const StockMovementPage = () => {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [formData, setFormData] = useState({
    movementType: 'in',
    sku: '',
    quantity: '',
    fromLocation: '',
    toLocation: '',
    movementDate: new Date().toISOString().split('T')[0],
    reason: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockMovements: StockMovement[] = [
      {
        id: '1',
        movementType: 'in',
        sku: 'SKU-001',
        quantity: 100,
        movementDate: new Date().toISOString(),
        organizationId: 'org-1',
      },
    ];
    setMovements(mockMovements);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      const newMovement: StockMovement = {
        id: Date.now().toString(),
        movementType: formData.movementType as 'in' | 'out' | 'transfer',
        sku: formData.sku,
        quantity: parseInt(formData.quantity),
        fromLocation: formData.fromLocation || undefined,
        toLocation: formData.toLocation || undefined,
        movementDate: formData.movementDate,
        reason: formData.reason || undefined,
        organizationId: 'org-1',
      };
      setMovements([...movements, newMovement]);
      setFormData({
        movementType: 'in',
        sku: '',
        quantity: '',
        fromLocation: '',
        toLocation: '',
        movementDate: new Date().toISOString().split('T')[0],
        reason: '',
      });
      setLoading(false);
    }, 1000);
  };

  const columns = [
    { id: 'movementDate', label: 'Date', minWidth: 120, format: (value: string) => new Date(value).toLocaleDateString() },
    { id: 'movementType', label: 'Type', minWidth: 100 },
    { id: 'sku', label: 'SKU', minWidth: 100 },
    { id: 'quantity', label: 'Quantity', minWidth: 100 },
    { id: 'fromLocation', label: 'From', minWidth: 120 },
    { id: 'toLocation', label: 'To', minWidth: 120 },
    { id: 'reason', label: 'Reason', minWidth: 150 },
  ];

  return (
    <Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Record Movement
              </Typography>
              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Movement Type"
                      select
                      value={formData.movementType}
                      onChange={(e) => setFormData({ ...formData, movementType: e.target.value as any })}
                      required
                    >
                      <MenuItem value="in">Stock In</MenuItem>
                      <MenuItem value="out">Stock Out</MenuItem>
                      <MenuItem value="transfer">Transfer</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="SKU"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                    />
                  </Grid>
                  {formData.movementType === 'transfer' && (
                    <>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="From Location"
                          value={formData.fromLocation}
                          onChange={(e) => setFormData({ ...formData, fromLocation: e.target.value })}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="To Location"
                          value={formData.toLocation}
                          onChange={(e) => setFormData({ ...formData, toLocation: e.target.value })}
                          required
                        />
                      </Grid>
                    </>
                  )}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Movement Date"
                      type="date"
                      value={formData.movementDate}
                      onChange={(e) => setFormData({ ...formData, movementDate: e.target.value })}
                      InputLabelProps={{ shrink: true }}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Reason"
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
                      fullWidth
                      startIcon={<Add />}
                      disabled={loading}
                      size="large"
                      sx={{
                        py: 1.5,
                        fontWeight: 600,
                      }}
                    >
                      {loading ? 'Recording...' : 'Record Movement'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={8}>
          <DataTable columns={columns} rows={movements} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default StockMovementPage;

