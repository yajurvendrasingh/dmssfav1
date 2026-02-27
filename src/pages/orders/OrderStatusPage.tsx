import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Button,
} from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { Order } from '../../types';

const OrderStatusPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    fromDate: '',
    toDate: '',
  });

  useEffect(() => {
    // TODO: Replace with actual API call
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNo: 'ORD-001',
        orderFrom: 'Distributor 1',
        orderTo: 'Retailer 1',
        orderDate: new Date().toISOString(),
        status: 'approved',
        items: [
          { id: '1', brand: 'Brand 1', category: 'Cat 1', subCategory: 'Sub 1', model: 'Model 1', sku: 'SKU-001', quantity: 10 },
        ],
        totalQuantity: 10,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        organizationId: 'org-1',
      },
    ];
    setOrders(mockOrders);
  }, []);

  const handleView = (order: Order) => {
    setSelectedOrder(order);
    setViewDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'rejected':
        return 'error';
      case 'pending':
        return 'warning';
      case 'delivered':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusTimeline = (order: Order) => {
    const timeline = [
      { status: 'Created', date: new Date(order.createdAt).toLocaleString(), completed: true },
      { status: 'Approved', date: order.status === 'approved' ? new Date(order.updatedAt).toLocaleString() : null, completed: order.status === 'approved' },
      { status: 'Delivered', date: order.status === 'delivered' ? new Date(order.updatedAt).toLocaleString() : null, completed: order.status === 'delivered' },
    ];
    return timeline;
  };

  const filteredOrders = orders.filter((order) => {
    if (filters.status && order.status !== filters.status) {
      return false;
    }
    return true;
  });

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Status"
              select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              size="small"
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="From Date"
              type="date"
              value={filters.fromDate}
              onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
              size="small"
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="To Date"
              type="date"
              value={filters.toDate}
              onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
              size="small"
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Order No.</TableCell>
              <TableCell>Order From</TableCell>
              <TableCell>Order To</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                <TableCell>{order.orderNo}</TableCell>
                <TableCell>{order.orderFrom}</TableCell>
                <TableCell>{order.orderTo}</TableCell>
                <TableCell>{order.totalQuantity}</TableCell>
                <TableCell>
                  <Chip label={order.status} color={getStatusColor(order.status) as any} size="small" />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => handleView(order)}>
                    <Visibility />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* View Order Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Order Details</DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Order No</Typography>
                <Typography variant="body1">{selectedOrder.orderNo}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Order From</Typography>
                <Typography variant="body1">{selectedOrder.orderFrom}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Order To</Typography>
                <Typography variant="body1">{selectedOrder.orderTo}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Date</Typography>
                <Typography variant="body1">{new Date(selectedOrder.orderDate).toLocaleDateString()}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Status Timeline</Typography>
                {getStatusTimeline(selectedOrder).map((step, index) => (
                  <Box key={index} sx={{ mb: 1, pl: 2, borderLeft: step.completed ? '2px solid green' : '2px solid gray' }}>
                    <Typography variant="body2" sx={{ fontWeight: step.completed ? 'bold' : 'normal' }}>
                      {step.status} {step.date && `- ${step.date}`}
                    </Typography>
                  </Box>
                ))}
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Items</Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Brand</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Model</TableCell>
                      <TableCell>SKU</TableCell>
                      <TableCell>Quantity</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedOrder.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.brand}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>{item.model}</TableCell>
                        <TableCell>{item.sku}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderStatusPage;

