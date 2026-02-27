import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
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
} from '@mui/material';
import { Visibility, CheckCircle, Cancel } from '@mui/icons-material';
import { Order } from '../../types';

const OrderApprovalPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [filters, setFilters] = useState({
    orderNo: '',
    fromDate: '',
    toDate: '',
    status: '',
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
        status: 'pending',
        items: [
          { id: '1', brand: 'Brand 1', category: 'Cat 1', subCategory: 'Sub 1', model: 'Model 1', sku: 'SKU-001', quantity: 10 },
        ],
        totalQuantity: 10,
        createdAt: new Date().toISOString(),
        organizationId: 'org-1',
        updatedAt: new Date().toISOString(),
      },
    ];
    setOrders(mockOrders);
  }, []);

  const handleView = (order: Order) => {
    setSelectedOrder(order);
    setViewDialogOpen(true);
  };

  const handleApprove = (order: Order) => {
    setSelectedOrder(order);
    setApprovalDialogOpen(true);
  };

  const handleApproveConfirm = () => {
    // TODO: Replace with actual API call
    setOrders(orders.map((o) => (o.id === selectedOrder?.id ? { ...o, status: 'approved' } : o)));
    setApprovalDialogOpen(false);
    setSelectedOrder(null);
  };

  const handleReject = () => {
    if (!rejectReason) {
      alert('Please provide a reason for rejection');
      return;
    }
    // TODO: Replace with actual API call
    setOrders(orders.map((o) => (o.id === selectedOrder?.id ? { ...o, status: 'rejected' } : o)));
    setApprovalDialogOpen(false);
    setSelectedOrder(null);
    setRejectReason('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'rejected':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filters.orderNo && !order.orderNo.toLowerCase().includes(filters.orderNo.toLowerCase())) {
      return false;
    }
    if (filters.status && order.status !== filters.status) {
      return false;
    }
    return true;
  });

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Order No"
              value={filters.orderNo}
              onChange={(e) => setFilters({ ...filters, orderNo: e.target.value })}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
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
          <Grid item xs={12} sm={6} md={3}>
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
          <Grid item xs={12} sm={6} md={3}>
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
              <option value="rejected">Rejected</option>
            </TextField>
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
                  {order.status === 'pending' && (
                    <>
                      <IconButton size="small" color="success" onClick={() => handleApprove(order)}>
                        <CheckCircle />
                      </IconButton>
                      <IconButton size="small" color="error" onClick={() => handleApprove(order)}>
                        <Cancel />
                      </IconButton>
                    </>
                  )}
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

      {/* Approval Dialog */}
      <Dialog open={approvalDialogOpen} onClose={() => setApprovalDialogOpen(false)}>
        <DialogTitle>Approve/Reject Order</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Reason for Rejection (if rejecting)"
            multiline
            rows={4}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApprovalDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleReject} color="error">Reject</Button>
          <Button onClick={handleApproveConfirm} color="success" variant="contained">Approve</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderApprovalPage;

